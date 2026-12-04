"""網頁端對端：大六壬（12-7）（排盤分頁「六壬」：天地盤、四課、三傳 → 解讀六段 → 沒時辰的說明 → 一頁式報告 → mock 模式）。離線模式，不花錢。
等待一律等元素出現（不靠固定秒數），慢機器也不會誤判。"""

import pytest

from tests.e2e.conftest import cast

pytestmark = pytest.mark.usefixtures("server")
WAIT = 30000


def _open_liuren(page):
    page.locator("#chart-system-seg [data-system=liuren]").click()


def test_liuren_tab_shows_plate_courses_chuan(page):
    cast(page)
    _open_liuren(page)
    area = page.locator("#chart-area")
    area.locator(".lr-plate").wait_for(timeout=WAIT)
    assert area.locator(".lr-cell").count() == 12
    assert area.locator(".lr-course").count() == 4
    assert area.locator(".lr-chuan-row").count() == 3
    assert area.locator(".lr-cell.in-chuan").count() == 3                   # 三傳丑寅卯各在天盤一格
    txt = area.inner_text()
    for t in ("天地盤", "四課", "三傳", "元首課", "申（傳送）", "青龍", "九宗門"):
        assert t in txt, t
    assert area.locator(".school-mark").count() > 0                         # 月將、貴人有流派歧見


def test_liuren_reading_has_six_sections(page):
    page.click("[data-tab=reading]")
    page.locator("#reading-system-seg [data-system=liuren]").click()
    page.click("#reading-btn")
    page.locator("#reading-area .section").nth(5).wait_for(timeout=WAIT)
    titles = [s.inner_text().strip()[:2] for s in page.locator("#reading-area .section h3").all()]
    assert titles == ["總論", "課體", "人我", "發端", "經過", "結果"]
    assert "依據" in page.locator("#reading-area").inner_text()


def test_liuren_without_time_explains(page):
    page.click("[data-tab=cast]")
    cast(page, t="")
    page.locator("#chart-system-seg [data-system=liuren]").click()
    page.wait_for_function("() => document.querySelector('#chart-area').innerText.includes('時辰')", timeout=WAIT)


def test_report_includes_liuren(page, server):
    page.goto(server + "/report.html?name=小美&birth_date=1990-06-15&birth_time=14:30&gender=female&place=台北")
    page.wait_for_function("() => document.body.innerText.includes('大六壬解讀') && document.querySelectorAll('.section').length >= 18", timeout=60000)
    txt = page.inner_text("body")
    for t in ("大六壬", "元首課", "怎麼起課的", "發端", "結果"):
        assert t in txt, t
    page.goto(server + "/")


def test_mock_mode_renders_liuren(page, server):
    page.goto(server + "/index.html?mock=1")
    page.locator("#birth-panel").wait_for(timeout=WAIT)
    cast(page)
    _open_liuren(page)
    page.locator("#chart-area .lr-plate").wait_for(timeout=WAIT)
    assert page.locator("#chart-area .lr-course").count() == 4
    page.goto(server + "/")


def test_no_console_errors_liuren(page):
    assert page.errors == [], page.errors  # type: ignore[attr-defined]

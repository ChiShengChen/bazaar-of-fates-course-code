"""網頁端對端：梅花易數（排盤分頁「梅花」→ 本卦／互卦／變卦 → 解讀六段 → 沒時辰的說明 → 一頁式報告 → mock 模式）。離線模式，不花錢。
等待一律用 wait_for_*（等到畫面真的出來），不用固定秒數：第一次排盤在慢的機器上會超過 1.5 秒。"""

import pytest

from tests.e2e.conftest import cast

pytestmark = pytest.mark.usefixtures("server")
WAIT = 30000


def _meihua_tab(page):
    page.locator("#chart-system-seg [data-system=meihua]").click()


def test_meihua_tab_shows_three_hexagrams(page):
    cast(page)
    _meihua_tab(page)
    page.wait_for_selector("#chart-area .mh-gua", timeout=WAIT)
    area = page.locator("#chart-area")
    assert area.locator(".mh-gua").count() == 3
    assert area.locator(".mh-gua").first.locator(".mh-line").count() == 6
    assert area.locator(".mh-line.moving").count() == 1                 # 只有本卦畫動爻
    txt = area.inner_text()
    for t in ("離為火", "澤風大過", "火山旅", "35", "43 ÷ 6", "比和", "體"):
        assert t in txt, t


def test_meihua_reading_has_six_sections(page):
    page.click("[data-tab=reading]")
    page.locator("#reading-system-seg [data-system=meihua]").click()
    page.click("#reading-btn")
    page.wait_for_function("document.querySelectorAll('#reading-area .section').length >= 6", timeout=WAIT)
    txt = page.locator("#reading-area").inner_text()
    for t in ("總論", "流年", "依據", "命盤對照", "互卦"):
        assert t in txt, t


def test_meihua_without_time_explains(page):
    page.click("[data-tab=cast]")
    cast(page, t="")
    _meihua_tab(page)
    page.wait_for_function("document.querySelector('#chart-area').innerText.includes('出生時辰')", timeout=WAIT)
    assert page.locator("#chart-area .mh-gua").count() == 0


def test_report_includes_meihua(page, server):
    page.goto(server + "/report.html?name=小美&birth_date=1990-06-15&birth_time=14:30&gender=female&place=台北")
    page.wait_for_function("document.body.innerText.includes('梅花易數解讀') && document.querySelectorAll('.section').length >= 18"
                           " && document.body.innerText.includes('本報告')", timeout=60000)
    txt = page.inner_text("body")
    for t in ("梅花易數", "離為火", "火山旅", "每一步怎麼算的"):
        assert t in txt, t
    assert page.locator(".mh-gua").count() == 3
    page.goto(server + "/")


def test_mock_mode_renders_meihua(page, server):
    page.goto(server + "/index.html?mock=1")
    cast(page)
    _meihua_tab(page)
    page.wait_for_selector("#chart-area .mh-gua", timeout=WAIT)
    assert page.locator("#chart-area .mh-gua").count() == 3
    page.goto(server + "/")


def test_no_console_errors_meihua(page):
    assert page.errors == [], page.errors  # type: ignore[attr-defined]

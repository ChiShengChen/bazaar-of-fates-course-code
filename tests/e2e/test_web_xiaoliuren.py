"""網頁端對端：小六壬（排盤分頁「小六壬」→解讀「三宮走勢／時機宜忌」→一頁式報告→mock 模式）。離線模式，不花錢。"""

import pytest

from tests.e2e.conftest import cast

pytestmark = pytest.mark.usefixtures("server")


def test_xiaoliuren_tab_shows_six_palaces_and_steps(page):
    cast(page)
    page.locator("#chart-system-seg [data-system=xiaoliuren]").click()
    page.wait_for_selector("#chart-area .xl-palace", timeout=15000)
    area = page.locator("#chart-area")
    assert area.locator(".xl-palace").count() == 6
    assert area.locator(".xl-palace.result").inner_text().startswith("赤口")
    assert area.locator(".xl-mark").count() == 3                       # 月、日、時各標一次
    txt = area.inner_text()
    for t in ("月上", "日上", "時上", "五月廿三", "未時", "本課", "小吉→速喜→赤口", "宜慎言"):
        assert t in txt, t


def test_xiaoliuren_reading_has_its_own_sections(page):
    page.click("[data-tab=reading]")
    page.locator("#reading-system-seg [data-system=xiaoliuren]").click()
    page.click("#reading-btn")
    page.wait_for_function("document.querySelectorAll('#reading-area .section').length >= 6", timeout=20000)
    txt = page.locator("#reading-area").inner_text()
    for t in ("總論", "三宮走勢", "時機宜忌", "依據", "命盤對照"):
        assert t in txt, t
    heads = [s.inner_text().strip()[:2] for s in page.locator("#reading-area .section h3").all()]
    assert "性格" not in heads and "流年" not in heads


def test_xiaoliuren_without_time_lists_candidates(page):
    page.click("[data-tab=cast]")
    cast(page, t="")
    page.locator("#chart-system-seg [data-system=xiaoliuren]").click()
    page.wait_for_selector("#chart-area .xl-palace", timeout=15000)
    txt = page.locator("#chart-area").inner_text()
    assert "十二時辰候選" in txt and "資料不足" in txt


def test_report_includes_xiaoliuren(page, server):
    base = server + "/report.html?name=小美&birth_date=1990-06-15&birth_time=14:30&gender=female&place=台北"
    done = "document.body.innerText.includes('完成，可按')"
    page.goto(base)                                                     # 預設：小六壬的盤有，AI 解讀不多花一次
    page.wait_for_function(done, timeout=60000)
    txt = page.inner_text("body")
    assert "小六壬" in txt and "小吉→速喜→赤口" in txt and "小六壬解讀" not in txt
    page.goto(base + "&xiaoliuren=1")                                   # 主頁在小六壬分頁按「一頁式報告」會帶這個
    page.wait_for_function(done, timeout=60000)
    txt = page.inner_text("body")
    for t in ("小六壬解讀", "三宮走勢", "時機宜忌", "本報告"):
        assert t in txt, t
    page.goto(server + "/")


def test_mock_mode_renders_xiaoliuren(page, server):
    page.goto(server + "/index.html?mock=1")
    page.wait_for_timeout(800)
    cast(page)
    page.locator("#chart-system-seg [data-system=xiaoliuren]").click()
    page.wait_for_selector("#chart-area .xl-palace", timeout=15000)
    assert page.locator("#chart-area .xl-palace").count() == 6
    page.click("[data-tab=reading]")
    page.locator("#reading-system-seg [data-system=xiaoliuren]").click()
    page.click("#reading-btn")
    page.wait_for_selector("#reading-area .section h3", timeout=15000)
    assert "時機宜忌" in page.locator("#reading-area").inner_text()
    page.goto(server + "/")


def test_no_console_errors_xiaoliuren(page):
    assert page.errors == [], page.errors  # type: ignore[attr-defined]

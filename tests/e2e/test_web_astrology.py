"""網頁端對端：西洋占星（排盤分頁「占星」→ 行星位置表 → 解讀「相位總覽」→ 一頁式報告 → mock 模式）。離線模式，不花錢。"""

import pytest

from tests.e2e.conftest import fill_birth

pytestmark = pytest.mark.usefixtures("server")


def _cast_and_wait(page, **kw):
    """排盤後等按鈕恢復（紫微要一兩秒，固定等 1.5 秒在慢機器上不夠）。"""
    page.locator("#birth-panel").evaluate("el => el.open = true")
    fill_birth(page, **kw)
    page.click("#cast-btn")
    page.wait_for_function("() => !document.querySelector('#cast-btn').disabled", timeout=30000)


def test_astrology_tab_shows_planet_table(page):
    _cast_and_wait(page, place="台北")
    page.locator("#chart-system-seg [data-system=astrology]").click()
    area = page.locator("#chart-area")
    area.locator(".astro-table").wait_for(timeout=10000)
    assert area.locator(".astro-planet").count() == 10
    assert area.locator(".astro-angle").count() == 2
    assert area.locator(".astro-houses tbody tr").count() == 12
    txt = area.inner_text()
    for t in ("太陽", "雙子座", "23°54′", "天秤座 29°06′", "第九宮", "℞ 逆行", "三分相", "整宮制"):
        assert t in txt, t


def test_astrology_reading_has_aspect_section(page):
    page.click("[data-tab=reading]")
    page.locator("#reading-system-seg [data-system=astrology]").click()
    page.click("#reading-btn")
    page.locator("#reading-area .section h3", has_text="相位總覽").wait_for(timeout=30000)
    txt = page.locator("#reading-area").inner_text()
    for t in ("總論", "相位總覽", "上升天秤座", "依據"):
        assert t in txt, t


def test_report_includes_astrology(page, server):
    page.goto(server + "/report.html?name=小美&birth_date=1990-06-15&birth_time=14:30&gender=female&place=台北")
    page.get_by_text("相位總覽").first.wait_for(timeout=60000)
    txt = page.inner_text("body")
    for t in ("西洋占星", "天秤座 29°06′", "相位總覽", "本報告"):
        assert t in txt, t
    page.goto(server + "/")


def test_mock_mode_renders_astrology(page, server):
    page.goto(server + "/index.html?mock=1")
    page.wait_for_timeout(800)
    _cast_and_wait(page)
    page.locator("#chart-system-seg [data-system=astrology]").click()
    page.locator("#chart-area .astro-table").wait_for(timeout=5000)
    assert page.locator("#chart-area .astro-planet").count() == 10
    page.goto(server + "/")


def test_no_console_errors_astrology(page):
    assert page.errors == [], page.errors  # type: ignore[attr-defined]

"""大六壬 8640 課逐課對 kinliuren（12-7）。約一分鐘，預設跳過：

    pip install -e ".[liuren-oracle]"
    python -m pytest -m fullspace

同一套比對也能直接跑：python -m fortune.tools.liuren_fullspace --show 5
（本引擎自己的全空間自洽檢查不用 kinliuren，放在 tests/test_liuren.py，每次都跑。）
"""

import pytest

pytestmark = [
    pytest.mark.fullspace,
    pytest.mark.skipif("'fullspace' not in (config.getoption('markexpr') or '')",
                       reason="全空間比對約一分鐘：python -m pytest -m fullspace"),
]


def test_fullspace_against_kinliuren():
    pytest.importorskip("kinliuren")
    from fortune.tools.liuren_fullspace import oracle_check
    o = oracle_check()
    assert o["cases"] == 8640 and o["comparable"] >= 8630                # kinliuren 自己在 3 課出錯（IndexError）
    assert o["courses_agree"] == o["tried"]                              # 四課全部一致：月將加時、寄宮、上神都對
    assert o["generals_mismatch"] == {"niuyang": 0, "yangniu": 0}        # 十二天將兩種貴人表全部一致
    kinds = o["by_kind"]
    assert kinds["元首課"]["agree"] == kinds["元首課"]["total"]          # 元首課 100%
    assert kinds["重審課"]["agree"] / kinds["重審課"]["total"] > 0.98
    assert kinds["昴星課"]["agree"] / kinds["昴星課"]["total"] > 0.97
    # 三傳整體不是 100%：kinliuren 自己有 198 種課換占時答案就變、還把 248 課不相沖的標成返吟。
    # 數字變了代表規則或 kinliuren 版本動了，要回頭看差異清單（--show）
    assert o["chuan_agree"] / o["comparable"] > 0.79
    s, t = o["agree_where_kinliuren_stable"]
    assert s / t > 0.93

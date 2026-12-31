import sys, unittest
sys.path.insert(0, "workspace/bnb-veilpay")
from veilpay import ShieldedPoolSim, PaymentIntent, demo

class TestVeilPaySim(unittest.TestCase):
    def test_shield_and_balance(self):
        p = ShieldedPoolSim(); p.shield("pay_a", 1000, "USDT")
        self.assertEqual(p.balance("pay_a", "USDT"), 1000)
    def test_private_transfer_with_change(self):
        p = ShieldedPoolSim(); n = p.shield("pay_a", 1000, "USDT")
        p.private_transfer(n, "pay_b", 400)
        self.assertEqual((p.balance("pay_b","USDT"), p.balance("pay_a","USDT")), (400, 600))
    def test_double_spend_blocked(self):
        p = ShieldedPoolSim(); n = p.shield("pay_a", 1000, "USDT")
        p.private_transfer(n, "pay_b", 1000)
        with self.assertRaises(ValueError): p.private_transfer(n, "pay_c", 1)
    def test_overspend_blocked(self):
        p = ShieldedPoolSim(); n = p.shield("pay_a", 100, "USDT")
        with self.assertRaises(ValueError): p.private_transfer(n, "pay_b", 101)
    def test_public_view_hides_parties_and_amount(self):
        v = PaymentIntent("pay_a", "pay_b", 500, "USDT").public_view()
        self.assertEqual(v["parties"], "hidden"); self.assertEqual(v["amount"], "hidden")
        self.assertTrue(v["simulated"])
    def test_selective_disclosure_scoped(self):
        p = ShieldedPoolSim(); n = p.shield("pay_a", 700, "USDT")
        d = p.selective_disclosure(n, "auditor")
        self.assertEqual(d["amount"], 700); self.assertTrue(d["simulated"])
    def test_demo_conserves_value(self):
        d = demo()
        self.assertEqual(d["bob_balance"] + d["alice_change_balance"], 100_000)
        self.assertTrue(d["simulated"])

if __name__ == "__main__":
    unittest.main(verbosity=2)

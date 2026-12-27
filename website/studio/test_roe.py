"""Geometry checks can run with regular Python, without rendering a frame."""
from math import atan2, dist, hypot, tau
from pathlib import Path
import random
from statistics import pstdev
import sys
import unittest
sys.path.insert(0,str(Path(__file__).parent))
from roe import imperial_layer, oil_drops, settle, soft_shell, trout_layer, trout_shell, TROUT_RATIO


class GradeTest(unittest.TestCase):
    def test_salmon_oil(self):
        grains=trout_layer(1.15-.032,1.15*TROUT_RATIO,582)
        drops=list(oil_drops(grains,582))
        self.assertEqual(len(grains),len(drops))
        self.assertEqual(drops,list(oil_drops(grains,582)))
        for (x,y,z,r),(u,v,w,radius) in zip(grains,drops):
            offset=dist((x,y,z+.04*r),(u,v,w))
            self.assertGreater(offset,.3*r)
            self.assertLess(offset+radius,.96*r)
            self.assertTrue(.25*r<radius<.45*r)

    def test_trout(self):
        wall,mean=1.15-.032,1.15*TROUT_RATIO
        grains=trout_layer(wall,mean,582)
        self.assertEqual(grains,trout_layer(wall,mean,582))
        self.assertGreater(pstdev(2*g[3] for g in grains),.24*mean)
        self.assertGreater(len(grains),275)
        self.assertGreater(sum(g[3]**2 for g in grains)/wall**2,.81)
        self.assertTrue(all(.70*mean<=g[3]<=1.30*mean for g in grains))
        self.assertTrue(.025 < pstdev(g[2]+g[3] for g in grains)/mean < .08)
        for i,(x,y,z,r) in enumerate(grains):
            self.assertLessEqual(hypot(x,y)+r,wall+1e-8)
            self.assertTrue(-.05*mean < z+r < .24*mean)
            for u,v,_,b in grains[:i]:
                self.assertGreaterEqual(hypot(x-u,y-v),r+b-1e-8)

    def test_trout_shape(self):
        try:
            import numpy as np
        except ImportError:
            self.skipTest('Run with Blender for the NumPy mesh check')
        a=np.arange(128)*tau/128
        unit=np.vstack([np.column_stack((np.cos(a),np.sin(a),np.zeros_like(a))),
                        [(0,0,1),(0,0,-1)]])
        rng=random.Random(582)
        for _ in range(100):
            shell=trout_shell(unit,rng)
            widths=np.ptp(shell[:128,:2] @ unit[:64,:2].T,axis=0)
            self.assertTrue(.95 < widths.min()/widths.max() < .995)
            self.assertAlmostEqual(np.linalg.norm(shell[:,:2],axis=1).max(),1)
            self.assertAlmostEqual(shell[:,2].max(),1)

    def test_imperial(self):
        radius=1.075*.993
        wall=radius-.032
        mean=radius*.028
        grains=imperial_layer(wall,mean,81)
        self.assertGreater(len(grains),850)
        center,edge=[],[]
        for i,(x,y,z,r) in enumerate(grains):
            d=hypot(x,y)
            self.assertLessEqual(d+r,wall+1e-8)
            if d<.28*wall:center.append(z+r)
            if d>.94*wall:edge.append(z+r)
            for u,v,_,b in grains[:i]:
                if hypot(x-u,y-v)<r+b-1e-8:self.fail('Intersecting Imperial shells')
        self.assertGreater(min(center)-max(edge),.10*wall)
        self.assertGreater(pstdev(center),.2*mean)

    def test_shell(self):
        try:
            import numpy as np
        except ImportError:
            self.skipTest('Run with Blender for the NumPy mesh check')
        # Sample opposite points around the equator and both poles. A uniformly
        # scaled sphere or a rotated perfect ellipse would still be symmetric.
        a=np.arange(128)*tau/128
        unit=np.vstack([np.column_stack((np.cos(a),np.sin(a),np.zeros_like(a))),
                        [(0,0,1),(0,0,-1)]])
        rng=random.Random(67)
        shapes=[]
        for _ in range(100):
            shell=soft_shell(unit,rng)
            self.assertAlmostEqual(shell[:,2].max(),1)
            self.assertGreater(shell[:,2].min(),-1)
            self.assertAlmostEqual(np.linalg.norm(shell[:,:2],axis=1).max(),1)
            opposite=shell[:64,:2]+shell[64:128,:2]
            self.assertGreater(np.linalg.norm(opposite,axis=1).max(),.07)
            # Compare the widths over all azimuths. A displaced circle would
            # pass the asymmetry check above, but has equal widths everywhere.
            widths=np.ptp(shell[:128,:2] @ unit[:64,:2].T,axis=0)
            self.assertLess(widths.min()/widths.max(),.93)
            shapes.append(shell.tobytes())
        self.assertEqual(len(set(shapes)),100)

    def test_fill(self):
        for radius,seed in [(1,301),(1.02,81),(.927,69),(.87,67),(1.02,67),(1.1,67)]:
            wall=radius-.032
            mean=radius*.039
            grains=settle(wall,mean,seed)
            spread=pstdev(g[3] for g in grains)/mean
            self.assertTrue(.135<spread<.17)
            self.assertGreater(sum(g[3]<.80*mean for g in grains),len(grains)*.08)
            self.assertGreater(sum(g[3]>1.20*mean for g in grains),len(grains)*.08)
            edge_sectors=set()
            for i,(x,y,z,r) in enumerate(grains):
                self.assertTrue(.70*mean<=r<=1.30*mean)
                self.assertAlmostEqual(z+r,0)
                self.assertLessEqual(hypot(x,y)+r,wall+1e-8)
                if hypot(x,y)+r>wall-mean:
                    edge_sectors.add(int(16*(atan2(y,x)%tau)/tau))
                for u,v,w,b in grains[:i]:
                    if dist((x,y,z),(u,v,w))<r+b-1e-8:self.fail('Intersecting shells')
            self.assertEqual(len(edge_sectors),16)


if __name__=='__main__':
    suite=unittest.defaultTestLoader.loadTestsFromTestCase(GradeTest)
    if not unittest.TextTestRunner().run(suite).wasSuccessful():
        raise AssertionError('Roe geometry check failed')

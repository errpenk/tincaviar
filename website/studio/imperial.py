"""The fine-grain open tin and the rolled gold lid for the equipment overview."""
from studio import mat, cyl, ring
from accessories import lid, lathe
from roe import caviar
from basalt import grain


def open_tin(x,y,r,h):
    satin=mat('Pale drawn gold','#e2cb8e',.86,.285)
    grain(satin,8,.004,(1,1,25))
    # Thin drawn wall, a narrow bottom seam and a rolled return at the mouth.
    p=[(.001,.036),(.89,.036),(.93,.034),(.954,.015),(.976,.001),(.985,.001),
       (.992,.006),(.993,.014),(.991,.026),(.982,.041),(.98,.053),
       (.981,h-.055),(.985,h-.035),(.998,h-.018),(1,h-.008),(.997,h-.002),
       (.991,h+.001),(.983,h+.001),(.978,h-.004),(.969,h-.023),(.963,h-.046),
       (.963,.074),(.952,.063),(.93,.055),(.001,.055)]
    body=lathe('Imperial open tin',[(a*r,b) for a,b in p],satin,224)
    body.location=(x,y,0)
    caviar(x,y,r*.993,h,81,imperial=True)


def imperial_lid():
    trim=mat('Rolled gold shoulder','#eabd6b',.92,.244)
    grain(trim,6,.003,(1,1,23))
    lid(0,0,0,1,trim)
    paper=mat('Satin black label','#101014',0,.46)
    paper.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value=.17
    grain(paper,214,.00047)
    cyl('Black paper stock',(0,0,.151),.849,.005,paper,.001,n=224)
    foil=mat('Label keyline','#e5b973',.72,.31)
    for radius,width in ((.824,.007),(.798,.003)):
        ring('Concentric foil rule',(0,0,.154),radius,radius-width,.0008,foil,0,n=224)

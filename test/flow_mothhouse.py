def run(p,narrow,snap,out):
    p.evaluate("""Promise.all(['hall','atlas'].map(name=>{const a=new Image();a.src='assets/'+name+'.png';return a.decode()}))""")
    def tile(n):return f'[data-index="{n}"]'
    def flip(n):p.locator(tile(n)).click()
    def shot(name,i=0):
        p.wait_for_timeout(380)
        snap(name,{'tile':tile(i),'board':'#board','lamp':'.lantern','bloom':'.bloom:first-child'})
    assert p.locator('.tile').count()==6
    assert p.locator('#next').is_hidden()
    p.click('#sound')
    assert p.locator('#sound').get_attribute('aria-pressed')=='true'
    p.click('#sound')
    shot('fern')
    flip(0)
    p.keyboard.press('r')
    assert '0 turns' in p.locator('#score').inner_text().lower()
    p.keyboard.press('h')
    assert p.locator('.hinted').get_attribute('data-index')=='0'
    p.keyboard.press('Enter')
    shot('turn',2)
    flip(2)
    shot('step',3)
    flip(3)
    assert p.locator('.awake').count()==1
    p.wait_for_timeout(1000)
    shot('lit')
    p.click('#next')
    assert p.locator('.prism').count()==1
    shot('orchid')
    flip(0)
    shot('branch',4)
    for n in [4,5]:flip(n)
    assert p.locator('.awake').count()==1
    shot('split',2)
    flip(2)
    shot('length',3)
    flip(3)
    assert p.locator('.awake').count()==2
    p.wait_for_timeout(1000)
    shot('two')
    p.click('#next')
    assert p.locator('.pair').count()==2
    before=[p.locator(tile(i)).get_attribute('aria-label') for i in (2,6)]
    for n in [0,4,1,5]:flip(n)
    shot('moon',6)
    flip(6)
    assert all(p.locator(tile(i)).get_attribute('aria-label')!=a for i,a in zip((2,6),before))
    shot('twins',7)
    flip(7)
    shot('link',3)
    flip(3)
    assert p.locator('.awake').count()==3
    p.wait_for_timeout(1100)
    shot('three')
    p.click('#next')
    assert p.locator('dialog').is_visible()
    assert '15 turns' in p.locator('#result').inner_text()
    snap('window',{'card':'dialog'})
    p.click('#again')
    assert p.locator('#room').inner_text()=='Fern hall'
    assert p.locator('.awake').count()==0

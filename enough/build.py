# Generates enough-to-tip.html from template.html (and enough-to-tip-new.html from template-new.html), mechanism.js (the single source of truth), about.html and the
# embedded fonts, then verifies byte for byte that the embedded mechanism is the file calibration.js ran against.
import base64, sys, os, subprocess
os.chdir(os.path.dirname(os.path.abspath(__file__)))
r = subprocess.run(['node', 'calibration.js'], capture_output=True, text=True)
open('calibration-result.txt', 'w', encoding='utf-8').write(r.stdout)
if r.returncode != 0:
    sys.exit('BUILD REFUSED: calibration.js failed\n' + r.stdout[-2000:])
mech = open('mechanism.js', encoding='utf-8').read()
about = open('about.html', encoding='utf-8').read()
def font(f): return base64.b64encode(open('fonts/' + f, 'rb').read()).decode()
for tpl, name in [('template.html', 'enough-to-tip.html'), ('template-new.html', 'enough-to-tip-new.html')]:
    t = open(tpl, encoding='utf-8').read()
    subs = {
        '/*__F_O700__*/': font('oswald-700.woff2'),
        '/*__F_O500__*/': font('oswald-500.woff2'),
        '/*__F_B400__*/': font('barlow-400.woff2'),
        '/*__F_B600__*/': font('barlow-600.woff2'),
        '/*__ABOUT__*/': about,
        '/*__MECHANISM__*/': mech,
    }
    for k in subs: assert t.count(k) == 1, k
    for k, v in subs.items(): t = t.replace(k, v)
    open(name, 'w', encoding='utf-8').write(t)
    built = open(name, encoding='utf-8').read()
    if mech not in built:
        sys.exit('BUILD FAILED: embedded mechanism differs from mechanism.js in ' + name)
    print(f'built {name}: {len(built)} bytes; mechanism embedded verbatim ({len(mech)} bytes); calibration passed')

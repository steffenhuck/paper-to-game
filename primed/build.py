# Generates which-way-the-arrow-runs.html from template.html, mechanism.js (the single source of truth), about.html and
# the embedded font, then verifies byte for byte that the embedded mechanism is the file calibration.js ran against.
import base64, json, sys, os, subprocess
os.chdir(os.path.dirname(os.path.abspath(__file__)))
r = subprocess.run(['node', 'calibration.js'], capture_output=True, text=True)
open('calibration-result.txt', 'w', encoding='utf-8').write(r.stdout)
if r.returncode != 0:
    sys.exit('BUILD REFUSED: calibration.js failed\n' + r.stdout[-2000:])
n = subprocess.run(['node', 'numbers.js'], capture_output=True, text=True)
open('numbers-result.txt', 'w', encoding='utf-8').write(n.stdout)
mech = open('mechanism.js', encoding='utf-8').read()
about = open('about.html', encoding='utf-8').read()
font = base64.b64encode(open('fonts/vt323.woff2', 'rb').read()).decode()
t = open('template.html', encoding='utf-8').read()
subs = {
    '/*__F_VT__*/': font,
    "/*__ABOUT__*/''": json.dumps(about),
    '/*__MECHANISM__*/': mech,
}
for k in subs: assert t.count(k) == 1, k
for k, v in subs.items(): t = t.replace(k, v)
name = 'which-way-the-arrow-runs.html'
open(name, 'w', encoding='utf-8').write(t)
built = open(name, encoding='utf-8').read()
if mech not in built:
    sys.exit('BUILD FAILED: embedded mechanism differs from mechanism.js')
print(f'built {name}: {len(built)} bytes; mechanism embedded verbatim ({len(mech)} bytes); calibration passed')

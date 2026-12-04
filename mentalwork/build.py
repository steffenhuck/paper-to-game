# Generates the-mind-reader.html from template.html, mechanism.js (the single source of truth), about.html and the
# embedded fonts, then verifies byte for byte that the embedded mechanism is the file calibration.js ran against.
import base64, sys, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
mech = open('mechanism.js', encoding='utf-8').read()
about = open('about.html', encoding='utf-8').read()
def font(f): return base64.b64encode(open('fonts/' + f, 'rb').read()).decode()
t = open('template.html', encoding='utf-8').read()
subs = {
    '/*__F_RYE__*/': font('rye.woff2'),
    '/*__F_OSW5__*/': font('oswald-500.woff2'),
    '/*__F_OSW7__*/': font('oswald-700.woff2'),
    '/*__F_SPEC4__*/': font('spectral-latin-400-normal.woff2'),
    '/*__F_SPEC6__*/': font('spectral-latin-600-normal.woff2'),
    '/*__F_SPECI__*/': font('spectral-latin-400-italic.woff2'),
    '/*__ABOUT__*/': about,
    '/*__MECHANISM__*/': mech,
}
for k in subs: assert t.count(k) == 1, k
for k, v in subs.items(): t = t.replace(k, v)
name = 'the-mind-reader.html'
open(name, 'w', encoding='utf-8').write(t)
built = open(name, encoding='utf-8').read()
if mech not in built:
    sys.exit('BUILD FAILED: embedded mechanism differs from mechanism.js')
print(f'built {name}: {len(built)} bytes; mechanism embedded verbatim ({len(mech)} bytes)')

// Project-specific page for tpu (SenFabric), built from the paper.
// Every number on this page is taken from the paper text.
const SF_INK = '#0a0a0a';
const SF_MUTED = 'rgba(10,10,10,0.55)';
const SF_RULE = 'rgba(10,10,10,0.14)';

const SF_ABSTRACT = 'We present SenFabric, a one-step fabrication technique that 3D prints conductive TPU directly onto existing fabric. Rather than compensating for conductive material instability, SenFabric uses geometry-driven resistive structures in which motion changes conductive contact and reconfigures the effective path, producing characteristic signal responses that remain distinguishable despite variation in absolute resistance. We introduce four sensing primitives, slide, press, stretch, and bend, with geometric variables that control activation force, deformation range, and resolution, and a browser-based tool that adapts them to user-supplied outlines and generates routing, pins, and printable models. Four applications demonstrate wearable sensing, human–robot interaction, garment interfaces, and animal wearables, while evaluations show geometry-dominated sensing, cross-motion selectivity, and stable response under repeated use.';

function SenFabricPage({ project, allProjects }) {
  const sans = 'Roboto, system-ui, sans-serif';
  const mono = 'Roboto, system-ui, sans-serif';
  const A = 'assets/senfabric/';

  const idx = allProjects.findIndex((p) => p.id === project.id);
  const prev = allProjects[(idx - 1 + allProjects.length) % allProjects.length];
  const next = allProjects[(idx + 1) % allProjects.length];
  const num = String(idx + 1).padStart(2, '0');
  const shownMeta = [
    ...(project.meta || []).filter(([k]) => k !== 'tools' && k !== 'status'),
    ...(project.tags && project.tags.length ? [['keywords', project.tags.join(', ')]] : []),
  ];
  // Set `arxiv: '2611.01234'` on the entry in data.jsx once the preprint is public.
  const arxiv = project.arxiv;

  const [revealed, setRevealed] = React.useState(0);
  React.useEffect(() => {
    let i = 0, t;
    const tick = () => { i++; setRevealed(i); if (i < 14) t = setTimeout(tick, 70); };
    tick(); return () => clearTimeout(t);
  }, []);

  const Reveal = ({ i, children, style }) => (
    <div style={{ opacity: revealed > i ? 1 : 0, transform: revealed > i ? 'translateY(0)' : 'translateY(6px)', transition: 'opacity .5s ease, transform .5s ease', ...style }}>{children}</div>
  );
  const SectionLabel = ({ children, style }) => (
    <div style={{ fontFamily: mono, fontSize: 10, color: SF_MUTED, textTransform: 'uppercase', letterSpacing: 1.4, marginBottom: 14, fontWeight: 400, ...style }}>{children}</div>
  );
  const Cap = ({ children }) => (
    <div style={{ fontFamily: mono, fontSize: 10.5, color: SF_MUTED, marginTop: 10, letterSpacing: 0.4, fontWeight: 400, lineHeight: 1.5 }}>{children}</div>
  );
  const Body = ({ children, style }) => (
    <p style={{ fontFamily: sans, fontWeight: 300, fontSize: 16, lineHeight: 1.7, margin: '0 0 28px', color: SF_INK, maxWidth: '66ch', ...style }}>{children}</p>
  );
  const Plate = ({ src, alt, pad = 12 }) => (
    <figure style={{ margin: 0, border: `1px solid ${SF_RULE}`, background: '#fff', padding: pad }}>
      <img src={A + src} alt={alt} style={{ display: 'block', width: '100%', height: 'auto' }} />
    </figure>
  );
  const Half = ({ children }) => (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, alignItems: 'start' }}>{children}</div>
  );

  return (
    <div style={{ position: 'relative', minHeight: '100vh', background: '#fff', color: SF_INK, padding: '80px 32px 120px', fontFamily: sans, fontWeight: 300, maxWidth: 940, margin: '0 auto' }}>

      <Reveal i={0}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', fontFamily: mono, fontSize: 11, color: SF_MUTED, letterSpacing: 0.8, textTransform: 'uppercase', whiteSpace: 'nowrap', paddingBottom: 14 }}>
          <a href="../index.html" style={{ justifySelf: 'start', color: SF_INK, textDecoration: 'none' }}>← Home</a>
          <span>{num} / {String(allProjects.length).padStart(2, '0')}</span>
          <span style={{ justifySelf: 'end', display: 'inline-flex', gap: 16 }}>
            <a href={`${prev.id}.html`} style={{ color: SF_MUTED, textDecoration: 'none' }}>prev</a>
            <a href={`${next.id}.html`} style={{ color: SF_INK, textDecoration: 'none' }}>next →</a>
          </span>
        </div>
      </Reveal>

      <Reveal i={2} style={{ marginTop: 64 }}>
        <h1 style={{ fontFamily: sans, fontWeight: 300, fontSize: 30, lineHeight: 1.15, letterSpacing: -0.7, margin: 0, maxWidth: '30ch' }}>{project.title}</h1>
      </Reveal>
      <Reveal i={2} style={{ marginTop: 18 }}>
        <div style={{ fontFamily: sans, fontWeight: 300, fontSize: 17, color: SF_MUTED, letterSpacing: -0.3, maxWidth: '56ch' }}>{project.subtitle}</div>
      </Reveal>
      <Reveal i={3} style={{ marginTop: 36 }}>
        <Plate src="fig01-applications.jpg" alt="Four SenFabric applications: gesture glove, pressure skin on a robot arm, necklace slider, dog vest with bend sensors" />
        <Cap>
          A glove for gesture recognition, a pressure sensor on a robotic arm, a necklace-shaped
          slider for volume control, and a dog vest with bend sensors.
        </Cap>
      </Reveal>
      <Reveal i={3} style={{ marginTop: 28 }}>
        <p style={{ fontFamily: sans, fontWeight: 300, fontSize: 16, lineHeight: 1.65, margin: 0, maxWidth: '64ch', color: SF_INK }}>{project.blurb}</p>
      </Reveal>

      <Reveal i={4} style={{ marginTop: 48 }}>
        <dl style={{ margin: 0, paddingTop: 20, paddingBottom: 28 }}>
          {shownMeta.map(([k, v]) => (
            <div key={k} style={{ display: 'grid', gridTemplateColumns: '92px minmax(0,1fr)', columnGap: 20, padding: '6px 0' }}>
              <dt style={{ fontFamily: mono, fontSize: 10, color: SF_MUTED, textTransform: 'uppercase', letterSpacing: 1, fontWeight: 400, lineHeight: 2 }}>{k}</dt>
              <dd style={{ margin: 0, fontFamily: sans, fontSize: 13, fontWeight: 300, color: SF_INK, lineHeight: 1.45 }}>
                {v}
                {k === 'output' && arxiv && (
                  <span>, <a href={`https://arxiv.org/abs/${arxiv}`} target="_blank" rel="noopener" style={{ color: SF_INK, textUnderlineOffset: 3 }}>arXiv:{arxiv}</a></span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <Reveal i={6} style={{ marginTop: 80 }}>
        <SectionLabel>Abstract</SectionLabel>
        <p style={{ fontFamily: sans, fontWeight: 300, fontSize: 16, lineHeight: 1.7, margin: 0, color: SF_INK, maxWidth: '66ch' }}>{SF_ABSTRACT}</p>
      </Reveal>

      <Reveal i={7} style={{ marginTop: 96 }}>
        <SectionLabel>Method</SectionLabel>
        <Half>
          <div>
            <Plate src="fig02-pipeline.png" alt="Pipeline: design tool, on-fabric printing, sensing signal" />
            <Cap>
              A design tool turns an input pattern into a sensing structure. The structure is printed
              onto fabric in conductive TPU, and motion produces the sensing signal.
            </Cap>
          </div>
          <div>
            <Plate src="fig04-fabrication.jpg" alt="Printing on fabric without and with a temporary tape backing" />
            <Cap>
              Without a backing the fabric wrinkles and stretches during printing. A temporary tape
              backing stiffens it and gives more uniform deposition.
            </Cap>
          </div>
        </Half>
      </Reveal>

      <Reveal i={7} style={{ marginTop: 56 }}>
        <Plate src="fig03-principle.png" alt="Sensing principle: electrodes separated at rest, in contact under motion, and the readout circuit on fabric" />
        <Cap>
          At rest the electrodes are separated and the circuit is open. Motion brings them into
          contact. The printed geometry sets where and how many contacts form, so each configuration
          gives a different equivalent resistance and ADC reading.
        </Cap>
      </Reveal>

      <Reveal i={8} style={{ marginTop: 96 }}>
        <SectionLabel>Primitives</SectionLabel>
        <Body>
          Slide uses tall, thin fins for point-like finger motion along the surface, so contact
          position and order give the motion. Press uses domes that collapse onto the electrode below
          and grow the contact area. Stretch uses hooks that engage as the fabric elongates. Bend uses
          curved features that meet along their outer edges as the fabric curves.
        </Body>
        <Plate src="fig05-primitives.jpg" alt="Slide, press, stretch and bend primitives: structural design and fabricated samples under increasing input" />
        <Cap>
          For each primitive, the structural design and the fabricated sample under increasing input,
          from separated electrodes to increased contact.
        </Cap>
      </Reveal>

      <Reveal i={9} style={{ marginTop: 96 }}>
        <SectionLabel>Design space</SectionLabel>
        <Body>
          Required force is set by base thickness, from 0.6 to 1.2 mm for slide and 0.8 to 1.5 mm for
          press. Deformation range is set by the gap between adjacent features, from 0.5 to 6 mm for
          stretch, and by facet inclination for bend. Resolution is set by feature density, from 12 to
          24 pillars per 45 mm for slide and 4 to 6 domes per 50 mm for press.
        </Body>
        <Plate src="fig06-design-space.jpg" alt="Design space: force by base thickness, range by gap, resolution by density, and four primitives combined in one conductive path" />
        <Cap>
          Low configuration above the dashed line, high below. All four primitives can be combined
          and printed in a single conductive path.
        </Cap>
      </Reveal>

      <Reveal i={10} style={{ marginTop: 96 }}>
        <SectionLabel>Design tool</SectionLabel>
        <Plate src="fig07-design-tool.jpg" alt="The design tool: outline, sensing region, primitive, density and rotation, leads, pins, export" />
        <Cap>
          The outline is traced from an uploaded image and scaled to an input diameter. The sensing
          region is a percentage span of the object, and the two conductive traces are generated as
          routed leads or pins.
        </Cap>
      </Reveal>

      <Reveal i={11} style={{ marginTop: 96 }}>
        <SectionLabel>Applications</SectionLabel>
        <div style={{ display: 'grid', gap: 56 }}>
          <div>
            <Plate src="fig08-glove.jpg" alt="Four-finger sensing glove with one stretch primitive per finger" />
            <Cap>
              Each finger of the glove is mapped to a separate GPIO pin. As a finger bends forward,
              electrodes make contact with neighboring regions step by step.
            </Cap>
          </div>
          <Half>
            <div>
              <Plate src="fig09-robot-arm.jpg" alt="Press primitives on a robotic arm used for XY manipulation" />
              <Cap>
                Press primitives on a robotic arm. A press moves the arm along the axis and direction
                of that input.
              </Cap>
            </div>
            <div>
              <Plate src="fig10-necklace-bag.jpg" alt="Necklace slider for volume control and a tote bag with a cat motif and press sensing" />
              <Cap>
                A necklace-shaped pattern controls audio: sliding adjusts volume, pressing pauses. A
                printed bag with a cat motif plays a meow, purr or hiss depending on where it is touched.
              </Cap>
            </div>
          </Half>
          <Half>
            <div>
              <Plate src="fig11-dog-vest.jpg" alt="Dog vest with two star-shaped bend sensors and step detection signals" />
              <Cap>
                Two star-shaped sensors on a dog garment, wired under the fabric to a XIAO ESP32, with
                still and walking sequences and detected steps.
              </Cap>
            </div>
          </Half>
        </div>
      </Reveal>

      <Reveal i={12} style={{ marginTop: 96 }}>
        <SectionLabel>Evaluation</SectionLabel>
        <Body>
          Each primitive is printed in conductive TPU onto a nylon–spandex mesh at 61 × 43 × 10 mm and
          actuated on a dedicated rig, with an ESP32 recording resistance throughout. Each primitive
          engages a different interaction, so they are compared by the shape of the signal: where the
          response begins, where it saturates, and whether loading and unloading retrace the same
          path. Slide engages abruptly at ΔADC 620 and climbs to 2856. The peak sits at 0.90 of the
          engagement interval forward and 0.16 backward, so direction stays separable while the
          baseline varies from 56 to 288 counts. Press is logarithmic in load from 25 to 1500 g, a
          7.7% to 36.7% change. Stretch holds baseline through the first 17% strain, rises steeply to
          a plateau, and returns along a different path. Bend behaves the same way, with amplitude
          rising from 259 to 288 counts while the onset stays at 20 mm of travel.
        </Body>
        <Plate src="fig12-fingerprints.png" alt="Signal fingerprints of the four primitives" />
        <Cap>
          Signal fingerprints of the four primitives. Sampling rates and repeat counts differ by
          primitive: slide at 55 Hz over ten passes, press at 200 Hz for three presses at each of
          seven loads.
        </Cap>

        <div style={{ marginTop: 48 }}>
          <Body>
            A plain block of the same filament, printed with no internal pattern and about 4 kΩ at
            rest, is bent in the same jig. At 40 mm the printed primitive responds over 68% of the
            stroke while bending and 76% while releasing. The block responds over 56% while bending
            and 39% while releasing, and holds its bent value until the last 40% of the stroke.
          </Body>
          <Plate src="fig13-block-vs-primitive.jpg" alt="Plain conductive block and the bend primitive as a function of bending" />
          <Cap>
            Signal from a plain block and from the bend primitive as a function of % bending, in the
            same jig and actuator.
          </Cap>
        </div>

        <div style={{ marginTop: 48 }}>
          <Body>
            All four motions were applied to each primitive and compared against a
            primitive-specific activation threshold. For slide, press and stretch, non-target motions
            stay below threshold. The one overlap is press under bending, when the structure sits on
            a highly deformable region.
          </Body>
          <Half>
            <div>
              <Plate src="fig15-selectivity.png" alt="Cross-primitive selectivity across four motion types" />
              <Cap>
                Each row shows one sensor's response (mean ± 1 SD, n=5) to all four motion types
                against its activation threshold.
              </Cap>
            </div>
            <div>
              <Plate src="fig14-cycles.png" alt="Stretch primitive signal across 125 stretch and release cycles" />
              <Cap>
                The stretch primitive over 125 cycles of a 0–25 mm stroke.
              </Cap>
            </div>
          </Half>
          <Body style={{ marginTop: 28, marginBottom: 0 }}>
            Over 125 cycles of a 0–25 mm stroke, the resting baseline of the stretch primitive rises
            from about 91 to 318 counts and the peak falls from 2506 to 2254, a change of −10.1%. In
            the final cycles the peak sits about 1936 counts above the baseline.
          </Body>
        </div>
      </Reveal>

      <nav style={{ marginTop: 96, paddingTop: 24, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        <a href={`${prev.id}.html`} style={{ textDecoration: 'none', color: SF_INK, padding: '20px 0' }}>
          <div style={{ fontFamily: mono, fontSize: 10, color: SF_MUTED, textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 8 }}>← Previous</div>
          <div style={{ fontFamily: sans, fontSize: 22, fontWeight: 300, letterSpacing: -0.4 }}>{prev.title}</div>
        </a>
        <a href={`${next.id}.html`} style={{ textDecoration: 'none', color: SF_INK, padding: '20px 0', textAlign: 'right' }}>
          <div style={{ fontFamily: mono, fontSize: 10, color: SF_MUTED, textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 8 }}>Next →</div>
          <div style={{ fontFamily: sans, fontSize: 22, fontWeight: 300, letterSpacing: -0.4 }}>{next.title}</div>
        </a>
      </nav>

      <footer style={{ marginTop: 40, paddingTop: 20, display: 'flex', justifyContent: 'space-between', fontFamily: mono, fontSize: 10.5, color: SF_MUTED, textTransform: 'uppercase', letterSpacing: 1 }}>
        <a href="https://www.linkedin.com/in/yao-wang-gsd/" style={{ color: SF_INK, textDecoration: 'none' }}>linkedin.com/in/yao-wang-gsd</a>
        <span>Yao Wang 王瑶</span>
      </footer>
    </div>
  );
}

window.SenFabricPage = SenFabricPage;

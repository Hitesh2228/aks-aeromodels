export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  contentHtml: string;
  date: string;
  publishedAt?: string;
  author: string;
  authorRole?: string;
  category: string;
  readTime: string;
  image: string;
  tags: string[];
  relatedCategory?: 'engine' | 'aeromodels' | 'radio-receiver' | 'balsa-wood' | 'accessories';
  relatedProductId?: string;
  toc?: Array<{ id: string; title: string }>;
  keyTakeaways?: string[];
  faqs?: Array<{ q: string; a: string }>;
}

export const FALLBACK_POSTS: BlogPost[] = [
  {
    id: 'blog-1',
    slug: 'how-to-break-in-nitro-engine',
    title: 'Complete Guide: How to Break-in an O.S. Max Nitro Engine for Maximum Lifespan & Peak Compression',
    excerpt: 'Master needle valve tuning, the 4-cycle burble, thermal heat cycling, and oil lubrication ratios to eliminate flameouts and extend engine life beyond 300 flight hours.',
    date: 'Oct 02, 2026',
    publishedAt: '2026-10-02T10:00:00Z',
    author: 'Kartik Sharma (Lead Engine & Propulsion Specialist)',
    authorRole: 'Master Engine Builder & FAI Pylon Specialist',
    category: 'ENGINE TUNING',
    readTime: '8 min read',
    image: 'https://cdn.shopify.com/s/files/1/1026/5726/1844/files/eng-1-1.jpg?v=1791020055',
    tags: ['Engine Tuning', 'O.S. Max', 'Nitro', 'Maintenance', 'Heat Cycling', 'ABL Technology'],
    relatedCategory: 'engine',
    relatedProductId: 'eng-1',
    keyTakeaways: [
      'Never break in a brand-new nitro engine mounted on an airframe—always use a rigid test bench.',
      'Modern ABC/ABL engines require heat expansion (100°C–115°C) to seat properly; running them too cold causes premature piston wear.',
      'Always use fuel with at least 18%–20% lubricant containing pure degummed castor oil during initial runs.',
      'Back off 200–300 RPM from peak RPM to create a vital safety margin against in-flight leaning.',
      'SKYNODES UAV supplies 100% factory-sealed Japanese O.S. Max engines with official warranty and GST input tax credit across India.'
    ],
    contentHtml: `
      <div class="pilot-briefing">
        <div class="briefing-title">📋 PILOT BRIEFING & TECHNICAL OBJECTIVE</div>
        <p>A brand new <strong>O.S. Max two-stroke glow engine</strong>—such as the legendary <a href="/product/eng-1" class="inline-blog-link">O.S. Max .46 AX II</a>—is a masterpiece of Japanese precision metallurgy. Unlike automotive internal combustion engines, model glow powerplants do not employ mechanical steel piston rings in their Advanced Bimetallic Liner (ABL) and ABC specifications. The hermetic seal between the brass cylinder sleeve and high-silicon aluminum piston relies exclusively on a microscopically machined geometric taper.</p>
        <p>Executing a disciplined 60-minute thermal break-in on a test bench ensures instantaneous throttle response, reliable idle, and more than 300 flight hours of reliable compression. As the authorized distributor for O.S. Engines in India, <strong>SKYNODES UAV (Deolali Camp, Nashik, Maharashtra)</strong> maintains factory-sealed inventory backed by official inspection certificates, break-in needle configurations, and express insured pan-India dispatch.</p>
      </div>

      <h2 id="bench-setup">1. Safe Bench Mounting & Fuel Lubrication Setup</h2>
      <p>The single most destructive beginner mistake is bolting a brand-new nitro engine directly onto an airframe like the <a href="/product/sea-4" class="inline-blog-link">Seagull Boomerang V3 Trainer</a>. During early break-in runs, unburnt raw fuel, castor oil blowby, and heavy vibrational harmonics saturate unsealed balsa wood and weaken engine firewall joints.</p>
      
      <p>Mount the engine rigidly onto a dedicated aluminum test stand or hardwood bench clamped firmly to a workbench. Align the centerline of your fuel tank level with the carburetor spray bar to prevent fuel siphoning.</p>

      <div class="pilot-callout tip">
        <span class="callout-icon">💡</span>
        <div class="callout-body">
          <strong>Fuel Chemistry Specification:</strong> For initial bench break-in, run 10% to 15% nitromethane fuel containing 18% to 20% oil by volume. Crucially, verify that the fuel blend includes at least 3% to 5% degummed <em>castor oil</em> alongside synthetic lubricants. Unlike synthetic oils that flash off at high cylinder temperatures, castor oil maintains boundary lubrication beyond 260°C, depositing a sacrificial protective film across the piston crown.
        </div>
      </div>

      <h2 id="needle-setting">2. Initial Needle Setting: Dialing the "4-Cycle Burble"</h2>
      <p>Before connecting your <a href="/product/acc-4" class="inline-blog-link">LiPo Glow Plug Ignitor</a> and electric starter:</p>
      <ol>
        <li>Gently turn the high-speed brass needle valve clockwise until it lightly seats. <strong>Never force or overtighten it</strong>, or you will score the precision tapered seat.</li>
        <li>Open the needle counter-clockwise <strong>2.5 to 3.0 full turns</strong> from closed.</li>
        <li>Mount a balanced break-in propeller (for an O.S. Max .46 AX II, an 11x6 beechwood or composite prop is ideal).</li>
        <li>Prime the carburetor: place your thumb over the carburetor intake and rotate the propeller counter-clockwise 2 to 3 revolutions until fuel reaches the spray bar.</li>
      </ol>

      <p>Engage your <a href="/product/acc-4" class="inline-blog-link">12V High-Torque Starter</a>. When the engine fires, leave the glow driver attached for 15 seconds, then advance the throttle to full. The exhaust should produce a deep, smoky sputtering sound with continuous white smoke. In aeromodelling terminology, this is running in a <em>"four-cycle burble"</em>—running so rich that combustion occurs only every second revolution, flooding the crankcase and wrist pin with cooling oil.</p>

      <h2 id="thermal-cycling">3. The Thermal Expansion Cycle Protocol</h2>
      <p>Modern ABL and ABC sleeves are ground with a slight upward taper: the top of the cylinder sleeve is narrower than the bottom. When cold, the piston encounters heavy mechanical resistance at Top Dead Center (TDC). Running an ABC engine too cold prevents the brass sleeve from expanding, causing excessive ringless piston wear.</p>

      <div class="pilot-callout warning">
        <span class="callout-icon">⚠️</span>
        <div class="callout-body">
          <strong>Never Idle An ABC/ABL Engine During Break-In:</strong> Idling keeps cylinder head temperature below 75°C, trapping the piston inside an unexpanded sleeve. Always run break-in cycles at full throttle, using the needle valve to regulate cylinder temperature between 100°C and 115°C!
        </div>
      </div>

      <p>Follow this exact 5-cycle thermal protocol:</p>
      <ul>
        <li><strong>Cycle 1 (Rich Flushing):</strong> Run 2 minutes in a heavy 4-cycle burble (approx. 5,000 RPM). Pinch fuel line to shut down. Allow cylinder head to cool completely to ambient room temperature (approx. 10 minutes).</li>
        <li><strong>Cycle 2 (Mild Leaning):</strong> Turn needle valve clockwise 3 to 4 clicks. Run 3 minutes at 7,000 RPM. Shut down and cool completely.</li>
        <li><strong>Cycle 3 & 4 (Peak Heat Cycling):</strong> Lean another 4 clicks until the engine steps into clean 2-cycle operation for 30 seconds, then richen 5 clicks back to 4-cycle for 30 seconds. Alternate this thermal cycle for 4 minutes. Allow complete cooldown.</li>
        <li><strong>Cycle 5 (Final Setting):</strong> Lean to peak RPM using a digital optical tachometer, then immediately back off <strong>200 to 300 RPM rich</strong>. This rich buffer protects against in-flight leaning as fuel tank level drops.</li>
      </ul>

      <h2 id="flight-tuning">4. Transition Tuning & Low-Speed Needle Adjustment</h2>
      <p>Once high-speed break-in is finalized, tune the idle mixture screw:</p>
      <ul>
        <li>Let the engine idle at 2,400–2,600 RPM for 20 seconds.</li>
        <li>Rapidly advance the throttle stick to full power.</li>
        <li><strong>If the engine hesitates and dies with a dry gasp:</strong> The low-speed needle is too lean. Turn counter-clockwise 1/8th turn.</li>
        <li><strong>If the engine sputters with heavy smoke and slowly dies:</strong> The low-speed needle is too rich. Turn clockwise 1/8th turn.</li>
      </ul>

      <h2 id="aeo-faq">5. Frequently Asked Questions (Pilot Help Desk)</h2>
      <div class="aeo-faq-block">
        <div class="aeo-faq-item">
          <h4>Q: Can I break in an O.S. Max nitro engine directly mounted on my model airplane?</h4>
          <p><strong>A:</strong> No. Unburnt castor oil, raw methanol, and severe initial vibrations soften balsa wood firewalls and ruin model finishes. Always use a rigid test stand for the first 4 to 5 heat cycles.</p>
        </div>
        <div class="aeo-faq-item">
          <h4>Q: Where can I buy genuine factory-sealed O.S. Engines in India with GST billing?</h4>
          <p><strong>A:</strong> SKYNODES UAV is an authorized distribution channel for O.S. Engines Japan. All engines ship factory sealed from our Deolali Camp, Nashik facility with an official 18% GST Input Tax Credit (ITC) commercial invoice.</p>
        </div>
        <div class="aeo-faq-item">
          <h4>Q: What glow plug should I run in an O.S. Max .46 AX II?</h4>
          <p><strong>A:</strong> The genuine O.S. #8 medium-heat glow plug is the gold standard for sport and aerobatic flying across Indian ambient temperatures (20°C to 42°C).</p>
        </div>
      </div>
    `
  },
  {
    id: 'blog-2',
    slug: 'choosing-first-seagull-trainer',
    title: 'Seagull Boomerang V3 vs. Arising Star V2: The Definitive Novice Pilot Airframe Comparison',
    excerpt: 'Detailed aerodynamic analysis of wing loading, dihedral self-leveling stability, tricycle gear shock absorption, and engine matching for Indian flying strips.',
    date: 'Sep 25, 2026',
    publishedAt: '2026-09-25T10:00:00Z',
    author: 'Captain R. Verma',
    authorRole: 'Chief Flight Instructor & Aerobatic Evaluator',
    category: 'AIRFRAME COMPARISON',
    readTime: '8 min read',
    image: 'https://cdn.shopify.com/s/files/1/1026/5726/1844/files/sea-4-1.jpg?v=1791020061',
    tags: ['Seagull Models', 'Boomerang V3', 'Arising Star V2', 'Trainer', 'ARF', 'Aerodynamics'],
    relatedCategory: 'aeromodels',
    relatedProductId: 'sea-4',
    keyTakeaways: [
      'Semi-symmetrical airfoils on the Boomerang V3 permit basic aerobatics without sacrificing upright stability.',
      'Flat-bottom Clark-Y airfoils on the Arising Star V2 produce maximum low-speed lift and spin-proof stall mushing.',
      'Tricycle landing gear prevents propeller ground strikes on rough Indian club grass and dirt runways.',
      'Seagull Models ARF aircraft are 90% factory constructed from laser-cut contest balsa and finished in genuine German Oracover.',
      'SKYNODES UAV stocks 100% factory replacement cowls, canopies, and oleo landing gear struts across India.'
    ],
    contentHtml: `
      <div class="pilot-briefing">
        <div class="briefing-title">📋 FLIGHT INSTRUCTOR BRIEFING & AIRFRAME DYNAMICS</div>
        <p>Entering scale radio-controlled flight demands an airframe that affords you the split-seconds necessary to recognize orientation, react, and recover. For over two decades, Vietnam's <strong>Seagull Models</strong> has stood as the global benchmark for Almost-Ready-to-Fly (ARF) trainers, constructed from precision laser-cut contest balsa and aviation plywood covered in authentic German Oracover. If you are deciding between the <a href="/product/sea-4" class="inline-blog-link">Seagull Boomerang V3 (61" Span)</a> and the <strong>Arising Star V2 (63" Span)</strong>, here is how both airframes behave on Indian club strips.</p>
        <p>Both models are officially distributed in India by <strong>SKYNODES UAV</strong> with verified factory spare parts support (replacement fiberglass cowls, landing gear wire, and molded canopies) dispatched from our Deolali Camp, Nashik hangar.</p>
      </div>

      <h2 id="aerodynamic-profile">1. Airfoil Profiles and Dihedral Self-Correction</h2>
      <p>Flight behavior is defined by the wing's cross-sectional geometry:</p>
      
      <p>The <strong>Arising Star V2</strong> employs a high-lift, modified Clark-Y flat-bottom airfoil paired with a generous 5-degree dihedral angle. When a student pilot becomes disoriented in a steep 30-degree bank, releasing the transmitter sticks allows aerodynamic pressure to self-level the wings within two seconds without pilot intervention.</p>

      <p>The <strong>Boomerang V3</strong> features a semi-symmetrical airfoil with reduced 2.5-degree dihedral. It retains self-righting tendencies but tracks significantly cleaner through crosswinds and does not balloon upward under sudden full-throttle application. Once a student soloes, the Boomerang effortlessly executes inside and outside loops, crisp axial rolls, and inverted flight.</p>

      <div class="pilot-callout tip">
        <span class="callout-icon">✈️</span>
        <div class="callout-body">
          <strong>Instructor Selection Rule:</strong> If you are learning completely self-taught on a open field, the <em>Arising Star V2</em> is more forgiving. If you have an experienced club instructor, buddy-box link, or simulator experience, the <em><a href="/product/sea-4" class="inline-blog-link">Boomerang V3</a></em> will challenge and reward you for two complete flying seasons without requiring an airframe upgrade.
        </div>
      </div>

      <h2 id="landing-gear-durability">2. Runway Characteristics & Landing Gear Architecture</h2>
      <p>Most model flying strips in India are hard-packed soil or short grass rather than pristine tarmac. Landing gear integrity determines whether your flying weekend continues or ends on landing one.</p>

      <p>Both aircraft feature heavy-duty 4mm tempered steel tricycle landing gear. Placing the steerable nose gear forward of the Center of Gravity virtually eliminates the dreaded <em>"ground loop"</em> common to taildraggers. The Boomerang V3 incorporates reinforced composite torque-rod mounts that absorb hard beginner drop-ins without pulling the plywood mounting plate out of the fuselage bottom sheeting.</p>

      <p>For scratch builders building reinforcement doublers, refer to our <a href="/product/bal-2" class="inline-blog-link">AAA Contest Grade Balsa Sheets</a> to source high-density structural wood.</p>

      <h2 id="engine-powerplant">3. Powerplant Synergy: Nitro vs. Gas</h2>
      <p>Both airframes are engineered around standard .40 to .46 class powerplants:</p>
      <ul>
        <li><strong>The Proven Choice:</strong> Pairing either trainer with an <a href="/product/eng-1" class="inline-blog-link">O.S. Max .46 AX II Nitro Engine</a> provides an extraordinary 1.2:1 thrust-to-weight ratio. Takeoff requires less than 25 feet, and the pilot retains full throttle authority to climb out of any botched landing approach.</li>
        <li><strong>Economy Gas Alternative:</strong> For active club flyers completing 8 to 10 flights every weekend, installing a 10cc to 15cc gas engine lowers fuel operating expenses by over 80%.</li>
      </ul>

      <h2 id="verdict">4. Technical Comparison Matrix</h2>
      <table style="width:100%; border-collapse: collapse; margin: 1.5rem 0; font-size: 0.88rem;">
        <thead>
          <tr style="background: #3b0811; color: #ffffff; text-align: left;">
            <th style="padding: 10px; border: 1px solid #e6e0d5;">Flight Parameter</th>
            <th style="padding: 10px; border: 1px solid #e6e0d5;">Boomerang V3</th>
            <th style="padding: 10px; border: 1px solid #e6e0d5;">Arising Star V2</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="padding: 8px; border: 1px solid #e6e0d5;"><strong>Wingspan</strong></td>
            <td style="padding: 8px; border: 1px solid #e6e0d5;">61.0 in (155 cm)</td>
            <td style="padding: 8px; border: 1px solid #e6e0d5;">63.0 in (160 cm)</td>
          </tr>
          <tr style="background: #faf7f2;">
            <td style="padding: 8px; border: 1px solid #e6e0d5;"><strong>Airfoil Section</strong></td>
            <td style="padding: 8px; border: 1px solid #e6e0d5;">Semi-Symmetrical</td>
            <td style="padding: 8px; border: 1px solid #e6e0d5;">High-Lift Flat Bottom</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #e6e0d5;"><strong>Stall Characteristics</strong></td>
            <td style="padding: 8px; border: 1px solid #e6e0d5;">Predictable gentle nose drop</td>
            <td style="padding: 8px; border: 1px solid #e6e0d5;">Virtually spin-proof parachute mush</td>
          </tr>
          <tr style="background: #faf7f2;">
            <td style="padding: 8px; border: 1px solid #e6e0d5;"><strong>Aerobatic Repertoire</strong></td>
            <td style="padding: 8px; border: 1px solid #e6e0d5;">Loops, Rolls, Inverted, Cuban-8</td>
            <td style="padding: 8px; border: 1px solid #e6e0d5;">Gentle loops, lazy barrel rolls</td>
          </tr>
        </tbody>
      </table>

      <h2 id="aeo-faq">5. Frequently Asked Questions (Pilot Help Desk)</h2>
      <div class="aeo-faq-block">
        <div class="aeo-faq-item">
          <h4>Q: Is the Seagull Boomerang V3 fully constructed or does it require glue?</h4>
          <p><strong>A:</strong> The Boomerang V3 is an Almost-Ready-to-Fly (ARF) airframe. The wings, fuselage, and tail feathers are 90% factory built and pre-covered in German Oracover. Final assembly takes 4 to 6 hours using 30-minute epoxy and CA adhesive.</p>
        </div>
        <div class="aeo-faq-item">
          <h4>Q: Are replacement parts available if I damage the nose cowl or landing gear?</h4>
          <p><strong>A:</strong> Yes. SKYNODES UAV stocks genuine Seagull Models factory spare cowls, molded canopies, wing tubes, and aluminum landing gear sets with pan-India delivery.</p>
        </div>
        <div class="aeo-faq-item">
          <h4>Q: What radio transmitter is recommended for Seagull trainers?</h4>
          <p><strong>A:</strong> The <a href="/product/rad-1" class="inline-blog-link">Futaba 6K 8-Channel 2.4GHz Telemetry System</a> is ideal, offering telemetry voltage alarms, dual rates, and exponential control response.</p>
        </div>
      </div>
    `
  },
  {
    id: 'blog-3',
    slug: 'balsa-wood-density-guide',
    title: 'The Master Scratch-Builder’s Guide to Balsa Sheet Densities & Grain Cuts',
    excerpt: 'Demystifying A-grain, B-grain, and C-grain quarter-sawn cuts. How to calculate pounds-per-cubic-foot density to build flutter-free, feather-light contest airframes.',
    date: 'Sep 18, 2026',
    publishedAt: '2026-09-18T10:00:00Z',
    author: 'Build Specialist A. Deshmukh',
    authorRole: 'Master Scratch-Builder & Scale Modeler',
    category: 'BUILDING TECHNIQUES',
    readTime: '7 min read',
    image: 'https://cdn.shopify.com/s/files/1/1026/5726/1844/files/balsa-sheet-1.jpg?v=1791020064',
    tags: ['Balsa Wood', 'Contest Grade', 'Scratch Building', 'Airframe Tech', 'Laser Cutting'],
    relatedCategory: 'balsa-wood',
    relatedProductId: 'bal-1',
    keyTakeaways: [
      'Balsa is botanically classified as a hardwood (Ochroma pyramidale) with densities varying from 4 to 16+ lbs/cu ft.',
      'C-grain (quarter-sawn mottled) offers zero cross-grain flex, preventing high-speed aileron flutter.',
      'A-grain (tangent cut) bends easily around curved leading-edge D-tubes and fuselage turtle decks.',
      'Every balsa order from SKYNODES UAV is shipped in triple-layer rigid wooden armor with a 100% replacement guarantee if damaged.',
      '18% GST Input Tax Credit invoices are provided for aeronautical university labs and defense UAV research.'
    ],
    contentHtml: `
      <div class="pilot-briefing">
        <div class="briefing-title">📋 WORKSHOP BRIEFING & STRUCTURAL PHYSICS</div>
        <p>Balsa wood (<em>Ochroma pyramidale</em>) is nature's most sophisticated composite core. Its microscopic honeycomb cells trap stagnant air, delivering a strength-to-weight ratio that carbon fiber and fiberglass still struggle to match economically. However, designing an airframe without understanding <strong>grain cut and density</strong> is like selecting structural steel without knowing its tensile grade.</p>
        <p>At <strong>SKYNODES UAV (Nashik, Maharashtra)</strong>, our climate-controlled warehouse stocks certified <a href="/product/bal-1" class="inline-blog-link">AAA Contest Grade Balsa Sheets</a>, precision-cut to 100mm width × 1000mm length and sorted by grain and density for competition scratch-builders and UAV engineering labs.</p>
      </div>

      <h2 id="density-calculation">1. Metric Density Calculation Formula (lbs/cu ft)</h2>
      <p>Standard sheets in India measure <strong>100 mm wide × 1000 mm long</strong> (approx 4" × 39.4"). To determine the exact density of any sheet in your workshop:</p>
      <ol>
        <li>Weigh the sheet on a precision digital kitchen scale in grams.</li>
        <li>Measure the thickness with a digital vernier caliper in millimeters (e.g. 1.5mm, 2.0mm, or 3.0mm).</li>
        <li>Apply this verified metric workshop formula:</li>
      </ol>

      <div class="pilot-callout tip">
        <span class="callout-icon">📐</span>
        <div class="callout-body">
          <strong>Direct Metric Conversion Formula:</strong><br />
          <code>Density (lbs/cu ft) = (Weight in grams / Thickness in mm) × 0.624</code><br />
          <em>Example:</em> A 2.0mm sheet weighing 20.0 grams has a density of (20 / 2) × 0.624 = <strong>6.24 lbs/cu ft</strong> (True Contest Grade!).
        </div>
      </div>

      <h2 id="grain-classification">2. The Three Grain Cuts: A, B, and C</h2>
      <p>The orientation of the log against the sawmill blade dictates how the finished sheet reacts under flight aerodynamic loads:</p>

      <h3>A-Grain (Tangent Cut)</h3>
      <p>Characterized by broad, flame-like grain lines. A-grain is pliable across its width and bends effortlessly without cracking. It is the premier choice for wrapping leading-edge D-tubes, curved fuselage turtledecks, and wheel pants. Soaking in warm water with 5% household ammonia allows you to form complex compound curves without heating irons.</p>

      <h3>B-Grain (Intermediate Cut)</h3>
      <p>The workhorse sheet showing mild grain striping with balanced rigidity and flexibility. Use B-grain for general wing ribs, fuselage side doublers, and empennage cores on sport aircraft.</p>

      <h3>C-Grain (Quarter-Sawn / Mottled Cut)</h3>
      <p>Identifiable by a distinctive shimmering, mottled pattern resembling snake skin. C-grain is cut radially across growth rings, yielding <strong>maximum torsional stiffness and zero cross-grain flex</strong>.</p>

      <div class="pilot-callout warning">
        <span class="callout-icon">⚠️</span>
        <div class="callout-body">
          <strong>Aero-Elastic Flutter Hazard:</strong> Never use flexible A-grain wood for ailerons, elevators, or wing spar shear webs! High-speed aerodynamic loads will induce control surface flutter that can shear a servo gear or snap an aileron horn in milliseconds. Always specify C-grain quarter-sawn sheets for control surfaces!
        </div>
      </div>

      <h2 id="application-guide">3. Density Classification by Airframe Component</h2>
      <ul>
        <li><strong>Contest Grade (5 to 7 lbs/cu ft):</strong> Indoor micro-models, trailing-edge cap strips, and tailplane surfaces where excess weight behind the CG must be avoided. Review our <a href="/blog/cg-balancing-and-lateral-trimming" class="inline-blog-link">Center of Gravity Balancing Guide</a> to see why saving 10 grams in the tail saves 30 grams of dead lead in the nose!</li>
        <li><strong>Medium Sport Grade (8 to 11 lbs/cu ft):</strong> Main wing ribs, fuselage sides, instrument panel bulkheads, and spar doublers.</li>
        <li><strong>Structural Hard Grade (12 to 16 lbs/cu ft):</strong> Heavy wing spars, landing gear bay ribs, engine firewall doublers, and servo mounting trays. For heavy bulkheads, explore our <a href="/product/bal-7" class="inline-blog-link">Heavy Balsa Planks (4mm to 15mm)</a>.</li>
      </ul>

      <h2 id="aeo-faq">4. Frequently Asked Questions (Workshop Desk)</h2>
      <div class="aeo-faq-block">
        <div class="aeo-faq-item">
          <h4>Q: How does SKYNODES UAV prevent balsa sheets from cracking during courier shipping in India?</h4>
          <p><strong>A:</strong> Every balsa order is sandwiched between rigid wooden support boards, encased in heavy-gauge bubble armor, and packed in reinforced export cartons. If any sheet arrives cracked, we replace it immediately for free under our 100% Transit Guarantee.</p>
        </div>
        <div class="aeo-faq-item">
          <h4>Q: Why is there a minimum 5-sheet order requirement for balsa sheets?</h4>
          <p><strong>A:</strong> Shipping 1 or 2 individual balsa sheets risks snapping in transit. A stack of 5 or more sheets creates structural thickness that resists bending during courier transit. You can mix and match any thickness combinations to meet the 5-sheet minimum.</p>
        </div>
        <div class="aeo-faq-item">
          <h4>Q: Can universities claim GST Input Tax Credit on bulk balsa purchases?</h4>
          <p><strong>A:</strong> Yes. Simply enter your institution GSTIN at checkout to receive a formal 18% GST tax invoice with HSN code 4407 for full tax credit claiming.</p>
        </div>
      </div>
    `
  },
  {
    id: 'blog-4',
    slug: 'futaba-telemetry-setup-guide',
    title: 'Mastering Futaba 2.4GHz Telemetry: Failsafe Protocols & Brownout Elimination',
    excerpt: 'Step-by-step setup for T-FHSS bidirectional telemetry on Futaba 6K and 16IZ radios. How to configure real-time receiver voltage alarms to prevent mid-air power dropouts.',
    date: 'Sep 10, 2026',
    publishedAt: '2026-09-10T10:00:00Z',
    author: 'Chief Electronics Specialist P. Joshi',
    authorRole: 'RF Telemetry & Avionics Engineer',
    category: 'RADIO & TELEMETRY',
    readTime: '7 min read',
    image: 'https://cdn.shopify.com/s/files/1/1026/5726/1844/files/rad-1-1.jpg?v=1791020058',
    tags: ['Futaba', 'Telemetry', 'Radio Systems', 'Safety', 'Failsafe', 'T-FHSS'],
    relatedCategory: 'radio-receiver',
    relatedProductId: 'rad-1',
    keyTakeaways: [
      'Receiver brownouts happen when high-torque digital servos pull battery voltage below 3.8V for even 30 milliseconds.',
      'Futaba T-FHSS telemetry transmits live receiver pack voltage back to your transmitter in real-time.',
      'Set receiver voltage telemetry alarm thresholds to 5.0V for 5-cell NiMH packs and 6.0V for 2S LiFe packs.',
      'Program Channel 3 throttle failsafe to 0% (engine idle/cutoff)—never leave failsafe in default "Hold" mode.',
      'All Futaba radio systems distributed by SKYNODES UAV are 100% DGCA & WPC frequency compliant in India.'
    ],
    contentHtml: `
      <div class="pilot-briefing">
        <div class="briefing-title">📋 AVIONICS BRIEFING & RF INTEGRITY</div>
        <p>In the era of 72MHz FM radios, RF crystal interference was the pilot's constant nightmare. Today, 2.4GHz frequency-hopping spread spectrum has eliminated channel clashes. Yet, planes still crash mysteriously. Over 65% of unexplained 2.4GHz crashes are not signal dropouts—they are <strong>onboard receiver brownouts</strong> triggered by voltage collapse under peak digital servo loads.</p>
        <p>The <a href="/product/rad-1" class="inline-blog-link">Futaba 6K 8-Channel 2.4GHz Telemetry System</a>, distributed in India by <strong>SKYNODES UAV</strong>, integrates bidirectional T-FHSS telemetry to monitor flight battery health continuously in real-time.</p>
      </div>

      <h2 id="brownout-mechanics">1. The Anatomy of an In-Flight Brownout</h2>
      <p>Microprocessors inside modern receivers like the Futaba R3006SB and R3008SB require a continuous, clean voltage supply (typically above 3.5V to 3.8V). When flying an aggressive aerobatic routine with five or six high-torque metal-gear servos, peak current draw can spike to 8–10 Amperes.</p>

      <p>If your receiver flight battery has high internal resistance or thin wiring, voltage drops below 3.5V for even 30 milliseconds. The receiver microprocessor reboots. During those 2 to 4 seconds of reboot initialization, the pilot has zero control authority, frequently culminating in a high-speed crash.</p>

      <h2 id="telemetry-config">2. Activating T-FHSS Bidirectional Telemetry on Futaba 6K</h2>
      <p>Futaba's T-FHSS protocol features a built-in transceiver that transmits telemetry data back to the transmitter screen without requiring auxiliary sensors:</p>
      <ol>
        <li>Access the <strong>SYSTEM</strong> menu on your Futaba transmitter.</li>
        <li>Select <strong>SYS-TYPE: T-FHSS Air</strong> (do not select S-FHSS, as S-FHSS is unidirectional and does not transmit telemetry data).</li>
        <li>Press and hold the link tact button on your R3006SB/R3008SB receiver while powering on. The LED will illuminate solid green, confirming a bidirectional lock.</li>
        <li>Verify receiver voltage appears on your main home screen (e.g. <code>Rx: 6.5V</code>).</li>
      </ol>

      <div class="pilot-callout tip">
        <span class="callout-icon">⚡</span>
        <div class="callout-body">
          <strong>Alarm Threshold Programming:</strong><br />
          In the <strong>TELEMETRY ➔ RX-BATT</strong> menu:<br />
          • For a 5-cell 6.0V NiMH pack, configure alarm threshold to <strong>5.0V</strong>.<br />
          • For a 2S 6.6V LiFe pack, configure alarm threshold to <strong>6.0V</strong>.<br />
          • Set Alarm Type to <em>VIBE + BUZZ</em>. High-compression engines like the <a href="/product/eng-1" class="inline-blog-link">O.S. Max .46 Nitro</a> produce high exhaust noise; transmitter haptic vibration ensures you never miss a critical battery warning!
        </div>
      </div>

      <h2 id="failsafe-programming">3. Critical Failsafe Programming</h2>
      <p>Never fly with default factory failsafe settings! In the <strong>FAIL SAFE</strong> menu:</p>
      <ul>
        <li><strong>Channel 3 (Throttle):</strong> Set to <code>F/S: 0%</code> (Engine Idle or Cutoff). If link is lost, the engine immediately idles or shuts down, preventing flyaway hazards.</li>
        <li><strong>Flight Controls (Aileron, Elevator, Rudder):</strong> Configure to <code>HOLD</code> or slight up-elevator to settle the model into a wings-level glide descent.</li>
      </ul>

      <h2 id="aeo-faq">4. Frequently Asked Questions (Avionics Help Desk)</h2>
      <div class="aeo-faq-block">
        <div class="aeo-faq-item">
          <h4>Q: Are Futaba 2.4GHz transmitters legal to operate in India?</h4>
          <p><strong>A:</strong> Yes. All Futaba systems supplied by SKYNODES UAV comply 100% with DGCA and Ministry of Communications (WPC) regulations for license-exempt 2.4GHz to 2.4835GHz spread spectrum frequency bands.</p>
        </div>
        <div class="aeo-faq-item">
          <h4>Q: Can I use 2S LiPo batteries directly with Futaba receivers?</h4>
          <p><strong>A:</strong> Modern Futaba receivers are rated for high voltage (up to 8.4V). However, verify that all connected servos (such as <a href="/product/acc-1" class="inline-blog-link">Futaba S-U300 Digital Servos</a>) are HV-rated before connecting unregulated 2S LiPo packs.</p>
        </div>
      </div>
    `
  },
  {
    id: 'blog-5',
    slug: 'gas-vs-nitro-vs-electric-powerplants',
    title: 'Gas vs. Nitro vs. Electric: The 2026 RC Pilot’s Decision Matrix for Scale Aircraft',
    excerpt: 'Detailed comparison of operating costs, torque curves, field logistics, scale acoustic realism, and clean-up time for 40-size to 60cc airframes.',
    date: 'Aug 28, 2026',
    publishedAt: '2026-08-28T10:00:00Z',
    author: 'Kartik Sharma (Lead Engine & Propulsion Specialist)',
    authorRole: 'Master Engine Builder & FAI Pylon Specialist',
    category: 'ENGINE TUNING',
    readTime: '8 min read',
    image: 'https://cdn.shopify.com/s/files/1/1026/5726/1844/files/eng-2-1.jpg?v=1791020056',
    tags: ['Engine Tuning', 'Gasoline', 'Nitro', 'Electric', 'Powerplants', 'DLE Engines', 'O.S. Max'],
    relatedCategory: 'engine',
    relatedProductId: 'eng-2',
    keyTakeaways: [
      'Nitro offers the highest power-to-weight ratio in smaller .40 to .65 size models with authentic smoke and scream.',
      'Gasoline (DLE 20cc to 65cc) has 10x lower fuel operating costs and is the undisputed king of giant scale aircraft.',
      'A 500ml tank of petrol costs approx ₹55, saving over ₹45,000 annually compared to nitro fuel for active flyers.',
      'Electric provides clean instantaneous torque but requires expensive multi-pack LiPo logistics and charging downtimes.',
      'SKYNODES UAV stocks both O.S. Max glow and DLE petrol powerplants with official Indian warranty and GST invoicing.'
    ],
    contentHtml: `
      <div class="pilot-briefing">
        <div class="briefing-title">📋 PROPULSION DECISION MATRIX</div>
        <p>Every aeromodeller faces the fundamental question when outfitting a new scale airframe: <em>Should I mount a classic high-RPM nitro glow engine, bolt on an economical 2-stroke gasoline powerplant, or install a clean brushless electric motor?</em> Each powertrain presents unique torque curves, field rituals, and operational costs under Indian conditions.</p>
        <p><strong>SKYNODES UAV (Deolali Camp, Nashik)</strong> provides official distribution for both Japanese <a href="/product/eng-1" class="inline-blog-link">O.S. Max Nitro Engines</a> and electronic CDI <a href="/product/eng-2" class="inline-blog-link">DLE Gasoline Powerplants</a> with verified bench-tuning specs and institutional GST billing.</p>
      </div>

      <h2 id="nitro-overview">1. Nitro Glow Engines: High-RPM Purity & Scale Sound</h2>
      <p>Methanol glow engines—such as the <a href="/product/eng-1" class="inline-blog-link">O.S. Max .46 AX II</a>—spin smaller props at 12,000 to 16,000 RPM, producing an unmistakable scale exhaust resonance and authentic trails of white smoke.</p>
      <ul>
        <li><strong>Pros:</strong> Ultra-lightweight crankcase; simple plumbing without high-voltage CDI ignition boxes; classic scale aerobatic sound and throttle feel.</li>
        <li><strong>Cons:</strong> Glow fuel costs ₹1,800 to ₹2,500 per gallon in India; unburnt castor oil requires 15 minutes of fuselage wiping after flying.</li>
      </ul>

      <h2 id="gas-overview">2. Gasoline Powerplants: Giant Scale Dominance & Fuel Economy</h2>
      <p>Engines like the <strong>DLE 20cc, DLE 35RA, and DLE 65cc</strong> operate on standard automotive pump petrol mixed with 2-stroke oil at 30:1 (break-in) or 40:1 (running), using microprocessor-controlled auto-advance CDI ignition.</p>

      <div class="pilot-callout tip">
        <span class="callout-icon">⛽</span>
        <div class="callout-body">
          <strong>Real-World Operating Cost Analysis (India):</strong><br />
          • A 500ml tank of petrol mixed with 2T oil costs roughly <strong>₹55</strong> and provides 18 minutes of flight.<br />
          • An equivalent 18-minute nitro flight consumes over <strong>₹350</strong> in glow fuel.<br />
          • Over 150 flights per year, a gas engine saves over <strong>₹44,000 in fuel costs alone</strong>—paying for the entire engine purchase in one season!
        </div>
      </div>

      <p>Gas powerplants swing massive scale wooden and carbon propellers with huge low-end torque. To handle the vibration pulses of large single-cylinder gas engines, build with high-density <a href="/product/bal-1" class="inline-blog-link">AAA Contest Balsa Wood</a> and aircraft birch plywood firewalls.</p>

      <h2 id="electric-overview">3. Brushless Electric Systems: Clean Precision</h2>
      <p>High-torque outrunner motors with 6S to 12S LiPo batteries offer instant throttle response and zero field noise, making them ideal for urban club strips with noise restrictions. However, bringing heavy 5000mAh packs, field generators, and waiting 30 minutes between charges cannot match the turn-around speed of combustion engines where you simply refuel and fly in 60 seconds.</p>

      <h2 id="aeo-faq">4. Frequently Asked Questions (Propulsion Desk)</h2>
      <div class="aeo-faq-block">
        <div class="aeo-faq-item">
          <h4>Q: At what wingspan or weight should I switch from nitro to gas?</h4>
          <p><strong>A:</strong> For aircraft with wingspans above 70 inches or all-up weight exceeding 4.5 kg, gasoline engines (20cc and above) are significantly more economical and provide superior propeller thrust.</p>
        </div>
        <div class="aeo-faq-item">
          <h4>Q: Does SKYNODES UAV supply DLE gas engine ignition spare parts?</h4>
          <p><strong>A:</strong> Yes. We stock genuine DLE CDI electronic ignition units, Hall sensor pick-ups, Walbro carburetor rebuild kits, and spark plugs with express shipping across India.</p>
        </div>
      </div>
    `
  },
  {
    id: 'blog-6',
    slug: 'cg-balancing-and-lateral-trimming',
    title: 'Center of Gravity (CG) Balancing & Lateral Trimming: The Secret to Spin-Proof Maiden Flights',
    excerpt: 'How to calculate aerodynamic neutral points, eliminate nose-heavy elevator tucks, and balance wings laterally to guarantee rock-solid tracking on maiden flights.',
    date: 'Aug 14, 2026',
    publishedAt: '2026-08-14T10:00:00Z',
    author: 'Captain R. Verma',
    authorRole: 'Chief Flight Instructor & Aerobatic Evaluator',
    category: 'BUILDING TECHNIQUES',
    readTime: '7 min read',
    image: 'https://cdn.shopify.com/s/files/1/1026/5726/1844/files/sea-1-1.jpg?v=1791020060',
    tags: ['CG Balancing', 'Trimming', 'Aerodynamics', 'Maiden Flight', 'Airframes', 'Seagull Models'],
    relatedCategory: 'aeromodels',
    relatedProductId: 'sea-1',
    keyTakeaways: [
      'A nose-heavy airplane flies poorly; a tail-heavy airplane flies only once.',
      'Always balance high-wing trainers right-side-up, and low-wing aerobats upside-down (inverted).',
      'Lateral wing balance prevents involuntary snap-rolls during low-speed landing flares.',
      'The 45-degree inverted climb test is the gold standard for verifying in-flight CG placement.',
      'SKYNODES UAV flight engineers provide complimentary CG and throw setup guidance on all Seagull ARF models.'
    ],
    contentHtml: `
      <div class="pilot-briefing">
        <div class="briefing-title">📋 PRE-FLIGHT BRIEFING & TRIM DYNAMICS</div>
        <p>There is a classic aviation maxim: <em>"A nose-heavy airplane flies poorly, but a tail-heavy airplane flies only once."</em> More than 70% of maiden flight crashes on Indian club airfields are not caused by radio failures or engine cuts—they stem directly from incorrect Center of Gravity (CG) placement and unaddressed lateral wing imbalance.</p>
      </div>

      <h2 id="cg-basics">1. Why Longitudinal CG Placement Dictates Stability</h2>
      <p>The Center of Gravity is the balance point where all gravitational mass concentrates. The aerodynamic Center of Lift (CL) acts approximately at the 25% to 30% Mean Aerodynamic Chord (MAC) of the wing.</p>
      <ul>
        <li><strong>Nose-Heavy Condition:</strong> The nose pitches down in turns. You run out of up-elevator authority during landing flare, causing hard three-point bounces that damage landing gear.</li>
        <li><strong>Tail-Heavy Condition:</strong> The aircraft becomes dynamically unstable. Tiny elevator inputs trigger violent pitch oscillations, and a stall instantly snaps into an unrecoverable flat spin.</li>
      </ul>

      <h2 id="balancing-technique">2. Proper Balancing Technique: The Gravity Rule</h2>
      <p>How you suspend the model during bench balancing depends on wing layout:</p>

      <div class="pilot-callout tip">
        <span class="callout-icon">⚖️</span>
        <div class="callout-body">
          <strong>The Golden Suspension Rule:</strong><br />
          • <strong>High-Wing Trainers</strong> (like the <a href="/product/sea-4" class="inline-blog-link">Seagull Boomerang V3</a>): Balance <strong>right-side up</strong>. The fuselage mass hangs below the wing pivot, creating a self-centering pendulum.<br />
          • <strong>Low-Wing Aerobats</strong> (like the <a href="/product/sea-1" class="inline-blog-link">Decathlon 122"</a> or Edge 540): Balance <strong>upside-down (inverted)</strong>. This places the fuselage mass below the wing pivot, giving you millimeter-precise balance sensitivity.
        </div>
      </div>

      <h2 id="lateral-balance">3. Don’t Forget Lateral (Span-Wise) Balance!</h2>
      <p>While pilots measure nose-to-tail CG, few check lateral wing balance. Because balsa wood density varies across sheets, one wing panel often weighs 15 to 30 grams more than the other.</p>
      <p>To check lateral balance: Loop a cord around the engine crankshaft and another around the rudder post. Lift the model off the bench. If the left wing drops, tape lead weight to the right wingtip spar until the wings sit dead level. A laterally balanced aircraft tracks true through vertical loops without corkscrewing.</p>

      <h2 id="flight-test">4. The 45-Degree Inverted Flight Test</h2>
      <p>Once airborne and trimmed at 75% throttle:</p>
      <ol>
        <li>Pull into a 45-degree climb.</li>
        <li>Roll inverted and release the elevator stick.</li>
        <li><strong>Observation:</strong>
          <ul>
            <li>If the nose dives toward the ground: <strong>The plane is nose-heavy</strong>. Shift battery rearward.</li>
            <li>If the nose climbs toward the sky: <strong>The plane is tail-heavy</strong>. Land immediately and add nose ballast!</li>
            <li>If the plane holds a gentle, shallow glide descent: <strong>The CG is dead center perfect.</strong></li>
          </ul>
        </li>
      </ol>

      <h2 id="aeo-faq">5. Frequently Asked Questions (Trim Desk)</h2>
      <div class="aeo-faq-block">
        <div class="aeo-faq-item">
          <h4>Q: How does fuel consumption affect CG on glow and gas airplanes?</h4>
          <p><strong>A:</strong> Always balance your aircraft with an <em>empty fuel tank</em>. As fuel burns off in flight, the CG naturally shifts slightly rearward. Balancing empty ensures the plane never becomes tail-heavy during landing.</p>
        </div>
        <div class="aeo-faq-item">
          <h4>Q: Where should the receiver battery pack be placed to adjust CG?</h4>
          <p><strong>A:</strong> Never add dead lead weight until you have exhausted moving your receiver battery, ignition battery, and ignition module forward or rearward in the radio compartment.</p>
        </div>
      </div>
    `
  },
  {
    id: 'blog-7',
    slug: 'dle-65cc-gas-engine-tuning-guide',
    title: 'Giant Scale Power: Complete DLE 65cc Gas Engine Carburetor Tuning, CDI Setup & Prop Selection',
    excerpt: 'Unlock 8.5 HP of raw vertical climb. Step-by-step Walbro carburetor needle tuning, Hall sensor timing, 30:1 synthetic fuel blending, and vibration-damped aluminum standoff mounting.',
    date: 'Oct 04, 2026',
    publishedAt: '2026-10-04T12:00:00Z',
    author: 'Kartik Sharma (Lead Engine & Propulsion Specialist)',
    authorRole: 'Master Engine Builder & FAI Pylon Specialist',
    category: 'ENGINE TUNING',
    readTime: '9 min read',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop',
    tags: ['Gas Engine', 'DLE 65cc', 'Carburetor Tuning', 'CDI Ignition', 'Giant Scale', 'Walbro'],
    relatedCategory: 'engine',
    relatedProductId: 'eng-2',
    keyTakeaways: [
      'Walbro diaphragm carburetors require positive crankcase pulse pressure; never obstruct the internal pulse hole.',
      'Baseline Walbro needle settings: Low-Speed (L) = 1.25 to 1.3 turns open, High-Speed (H) = 1.5 to 1.6 turns open.',
      'Mount the CDI ignition module and battery at least 250mm away from 2.4GHz receivers to eliminate spark RF noise.',
      'Pair with a balanced 23x8 or 24x8 carbon fiber propeller drilled using an accurate CNC steel drill guide.',
      'SKYNODES UAV supplies genuine DLE Engines with factory CDI units, mufflers, and 18% GST commercial invoices.'
    ],
    contentHtml: `
      <div class="pilot-briefing">
        <div class="briefing-title">📋 GIANT SCALE PILOT BRIEFING & POWER CURVE</div>
        <p>Upgrading to giant scale gasoline powerplants like the <a href="/product/eng-2" class="inline-blog-link">DLE 65cc Gas Engine</a> completely transforms the flight performance of large airframes. Delivering an astounding <strong>8.5 Horsepower at 8,500 RPM</strong>, the DLE 65cc provides unlimited vertical climb authority for models in the 85" to 122" category (such as the <a href="/product/sea-1" class="inline-blog-link">Champion Decathlon 122" V2</a>). However, gas engines require precise setup of Walbro diaphragm carburetors, auto-advance CDI ignitions, and fuel-oil ratios.</p>
        <p><strong>SKYNODES UAV (Deolali Camp, Nashik, Maharashtra)</strong> imports factory-sealed DLE Engines with official serial certificates, in-house technical tuning guidance, and 18% GST tax invoices.</p>
      </div>

      <h2 id="firewall-mounting">1. Firewall Standoff Rigging & Anti-Vibration Security</h2>
      <p>A 65cc single-cylinder engine generates immense low-frequency torque pulses. When mounting the DLE 65cc:</p>
      <ul>
        <li><strong>Use CNC Aluminum Standoffs:</strong> Always mount using the factory-matched machined aluminum standoffs. Never stack loose washers to alter thrust angles.</li>
        <li><strong>Firewall Backing Plates:</strong> Install a continuous 3mm aircraft aluminum backer plate on the rear face of the firewall to prevent blind nuts (T-nuts) from crushing into the plywood.</li>
        <li><strong>Thread Locking:</strong> Apply medium blue threadlocker (Loctite 242/243) to all four M5 mounting bolts. Re-torque after the first three flights.</li>
      </ul>

      <div class="pilot-callout warning">
        <span class="callout-icon">⚠️</span>
        <div class="callout-body">
          <strong>Crankcase Pulse Port Alert:</strong> The Walbro carburetor uses crankcase pressure pulses to drive its internal fuel pumping diaphragm. Ensure your carburetor mounting gasket is installed in the correct orientation so the small vacuum pulse hole remains completely open!
        </div>
      </div>

      <h2 id="cdi-ignition">2. Electronic CDI Ignition & RF Isolation Strategy</h2>
      <p>The DLE CDI auto-advance ignition unit operates from 4.8V up to 8.4V (direct 2S LiFe or LiPo battery). While modern 2.4GHz FHSS systems have high noise immunity, electrical spark discharge from high-voltage coils can generate wideband RF noise if improperly routed:</p>
      <ol>
        <li>Mount the CDI module forward of the firewall, keeping it a minimum of <strong>200mm to 250mm away</strong> from your <a href="/product/rad-1" class="inline-blog-link">Futaba 2.4GHz receiver and servos</a>.</li>
        <li>Never route the shielded spark plug high-tension lead parallel to servo wires or receiver antenna cables.</li>
        <li>Always install an electronic optical kill switch between the receiver and ignition battery to permit immediate engine shutdown from your transmitter switch in an emergency.</li>
      </ol>

      <h2 id="carb-tuning">3. Dialing Walbro Needles: Low-Speed (L) vs High-Speed (H)</h2>
      <p>Unlike glow carburetors with a single needle and air bleed, the Walbro carburetor features two independent metering circuits:</p>
      <ul>
        <li><strong>Low-Speed Needle (L):</strong> Controls idle mixture and throttle pickup from 1,400 RPM to approximately 4,000 RPM.</li>
        <li><strong>High-Speed Needle (H):</strong> Controls fuel volume at 75% to 100% full-throttle operation.</li>
      </ul>

      <div class="pilot-callout tip">
        <span class="callout-icon">💡</span>
        <div class="callout-body">
          <strong>Factory Baseline Settings:</strong><br />
          • <strong>Low Needle (L):</strong> Turn gently in clockwise until seated, then open <strong>1 turn and 20 minutes (approx 1.3 turns)</strong>.<br />
          • <strong>High Needle (H):</strong> Turn gently in until seated, then open <strong>1 turn and 35 minutes (approx 1.6 turns)</strong>.<br />
          Always adjust needles with the engine stopped to prevent propeller contact!
        </div>
      </div>

      <p>To tune the Low-Speed needle, start the engine and allow it to reach operating temperature (90°C to 110°C). Slam the throttle from idle to full. If the engine hesitates, coughs, and dies: the L needle is <em>too lean</em> (open 1/16th turn counter-clockwise). If it sputters, burbs heavily, and slowly clears its throat: the L needle is <em>too rich</em> (close 1/16th turn clockwise).</p>

      <h2 id="prop-and-fuel">4. Propeller Selection & 30:1 Synthetic Fuel Blend</h2>
      <p>For break-in (first 10 to 15 liters of fuel), run high-grade 91+ octane unleaded gasoline blended at <strong>30:1 with high-quality petroleum/mineral 2T two-stroke oil</strong>. Mineral oil allows the piston ring to properly seat against the nickel-plated cylinder wall. After break-in, transition to a premium 100% synthetic 2T racing oil mixed at <strong>40:1</strong> for cleaner combustion and zero carbon buildup.</p>
      <p>For giant scale aerobatics, a <strong>23x8</strong> prop yields blistering acceleration, while a <strong>24x8 carbon fiber prop</strong> produces optimal vertical pull and low-speed braking during downhill dive sequences.</p>

      <h2 id="aeo-faq">5. Frequently Asked Questions (Gas Engine Desk)</h2>
      <div class="aeo-faq-block">
        <div class="aeo-faq-item">
          <h4>Q: What spark plug does the DLE 65cc engine use?</h4>
          <p><strong>A:</strong> The DLE 65cc uses an NGK CM6 spark plug gapped to 0.020" (0.5mm). Always carry a spare plug in your flight line field box.</p>
        </div>
        <div class="aeo-faq-item">
          <h4>Q: How is the DLE 65cc engine shipped across India?</h4>
          <p><strong>A:</strong> All DLE engines are dispatched from our Nashik facility via insured express air courier, packaged in shock-absorbing foam with official serial certificates and 18% GST invoices.</p>
        </div>
      </div>
    `
  },
  {
    id: 'blog-8',
    slug: 'giant-scale-decathlon-122-build-review',
    title: 'Giant Scale Masterclass: Seagull Decathlon 122" V2 ARF Build Review, Aerobatics & Flight Trim',
    excerpt: 'Comprehensive field test of the 122-inch giant scale Decathlon. Aerodynamic rigging, heavy-duty aluminum landing gear dampening, Oracover maintenance, and scale aerobatic flight techniques.',
    date: 'Sep 29, 2026',
    publishedAt: '2026-09-29T10:00:00Z',
    author: 'Captain R. Verma',
    authorRole: 'Chief Flight Instructor & Aerobatic Evaluator',
    category: 'AIRFRAME COMPARISON',
    readTime: '8 min read',
    image: 'https://cdn.shopify.com/s/files/1/1026/5726/1844/files/sea-1-1.jpg?v=1791020060',
    tags: ['Giant Scale', 'Decathlon 122', 'Seagull Models', 'Aerobatics', 'Gas Airframe', 'Oracover'],
    relatedCategory: 'aeromodels',
    relatedProductId: 'sea-1',
    keyTakeaways: [
      'Functional aluminum wing struts carry real positive and negative G-flight loads on the 122" Decathlon.',
      'Massive 122" wingspan yields an ultra-light wing loading, enabling stable, slow-motion touch-and-goes.',
      'Pair with 60cc to 80cc petrol engines (like the DLE 65cc) for effortless vertical power and scale hammerheads.',
      'Equip dual high-torque metal-gear digital servos on elevators and a pull-pull wire setup on the rudder.',
      'SKYNODES UAV provides factory-backed spares and 18% GST tax invoices for giant scale aircraft across India.'
    ],
    contentHtml: `
      <div class="pilot-briefing">
        <div class="briefing-title">📋 SCALE FLIGHT EVALUATION & GIANT SCALE RIGGING</div>
        <p>Few experiences on an aeromodelling airfield equal the commanding presence of a <strong>giant scale 122-inch wingspan aircraft</strong> lining up on the runway. The <a href="/product/sea-1" class="inline-blog-link">Seagull Champion Xtreme Decathlon 122" V2 ARF</a> is an engineering tour-de-force: hand-crafted from selected balsa and aircraft plywood, finished in authentic German Oracover, and engineered specifically for 60cc to 80cc gasoline engines.</p>
        <p>Distributed officially across India by <strong>SKYNODES UAV</strong>, this giant scale platform is supported with genuine replacement fiberglass cowls, canopies, and aluminum landing gear assemblies dispatched directly from our Maharashtra warehouse.</p>
      </div>

      <h2 id="scale-presence">1. Scale Presence & Structural Engineering</h2>
      <p>With an overall length of 86.6 inches and a wing area exceeding 2,500 square inches, this Decathlon is a light aircraft in miniature. The two-piece wings slide over a heavy-wall aluminum joiner tube and are anchored by functional aerodynamic wing struts.</p>

      <div class="pilot-callout warning">
        <span class="callout-icon">⚠️</span>
        <div class="callout-body">
          <strong>Functional Wing Strut Warning:</strong> Unlike sport trainers where struts are ornamental, the Decathlon 122" wing struts carry real flight aerodynamic loads. Always secure strut clevises with high-grade M3 hex bolts and nylon locking nuts before every flight!
        </div>
      </div>

      <h2 id="powerplant-matching">2. Powerplant Matching: The DLE 65cc Advantage</h2>
      <p>While the airframe accepts 60cc to 80cc powerplants, pairing it with the <a href="/product/eng-2" class="inline-blog-link">DLE 65cc Gas Engine</a> creates a sublime power-to-weight balance. At approximately 11.5 kg all-up weight, the DLE 65cc spins a 24x8 propeller with enough thrust to pull the Decathlon through giant vertical loops, knife-edge passes, and inverted low-approach flybys without breaking a sweat.</p>

      <h2 id="servo-rigging">3. Servo Architecture & Linkage Geometry</h2>
      <p>Giant control surfaces require immense torque and slop-free linkages:</p>
      <ul>
        <li><strong>Ailerons:</strong> High-torque metal gear servos (minimum 20 kg-cm). Utilizing <a href="/product/acc-1" class="inline-blog-link">Futaba S.BUS Digital Servos</a> eliminates heavy multi-wire harnesses through the massive wing roots.</li>
        <li><strong>Elevators:</strong> Individual digital servos for left and right elevator halves mounted directly in the rear fuselage with short titanium pushrods.</li>
        <li><strong>Rudder:</strong> Heavy-duty vinyl-coated multi-strand stainless steel pull-pull cable linkage crossed inside the fuselage to guarantee dead-accurate center tracking.</li>
      </ul>

      <h2 id="flight-envelope">4. Flight Characteristics: Handling The Giant</h2>
      <p>In the air, the Decathlon 122" displays true scale inertia. Roll response is crisp yet authoritative. Inverted flight requires only a breath of down-elevator when the Center of Gravity is correctly calibrated (as described in our <a href="/blog/cg-balancing-and-lateral-trimming" class="inline-blog-link">CG Balancing & Lateral Trimming Guide</a>).</p>
      <p>Landing the Decathlon is pure joy: the high-camber airfoil provides immense low-speed lift. Cut throttle to 15% on final approach, hold a gentle nose-up flare, and let the robust sprung aluminum landing gear grease the mains onto the strip.</p>

      <h2 id="aeo-faq">5. Frequently Asked Questions (Giant Scale Desk)</h2>
      <div class="aeo-faq-block">
        <div class="aeo-faq-item">
          <h4>Q: How is the giant scale Decathlon 122" boxed for shipping in India?</h4>
          <p><strong>A:</strong> Due to its massive dimensions, the Decathlon 122" is shipped in reinforced double-walled export cartons via specialized insured heavy surface cargo, ensuring 100% damage-free delivery to any city in India.</p>
        </div>
        <div class="aeo-faq-item">
          <h4>Q: What covering film is used on Seagull ARF aircraft?</h4>
          <p><strong>A:</strong> Seagull Models uses 100% genuine German Oracover polyester film, providing UV resistance, zero sagging under Indian heat, and easy wrinkle removal with a standard covering iron.</p>
        </div>
      </div>
    `
  },
  {
    id: 'blog-9',
    slug: 'seagull-pilatus-pc9-scale-turboprop-guide',
    title: 'Scale Warbird Mastery: Seagull Pilatus PC-9 60.6" ARF Flap Mixing, Retracts & Flight Dynamics',
    excerpt: 'Scale Royal Air Force cockpit detailing, split-flap pitch compensation, high-speed tracking, and powerplant matching (.46-.55 Nitro or 10cc Gas) for the legendary Pilatus PC-9.',
    date: 'Sep 22, 2026',
    publishedAt: '2026-09-22T10:00:00Z',
    author: 'Captain R. Verma',
    authorRole: 'Chief Flight Instructor & Aerobatic Evaluator',
    category: 'AIRFRAME COMPARISON',
    readTime: '7 min read',
    image: 'https://cdn.shopify.com/s/files/1/1026/5726/1844/files/sea-3-1.jpg?v=1791020061',
    tags: ['Pilatus PC-9', 'Scale Warbird', 'Flap Mixing', 'Seagull Models', 'Military Trainer', 'Retracts'],
    relatedCategory: 'aeromodels',
    relatedProductId: 'sea-3',
    keyTakeaways: [
      'Functional scale split-flaps introduce substantial aerodynamic drag—mix 4% to 6% down elevator to eliminate nose ballooning.',
      'The semi-symmetrical thin airfoil requires pilots to maintain 25% throttle during base-to-final turns to prevent tip stall.',
      'Mechanical retract linkages must be adjusted with zero servo binding at both locked-down and locked-up endpoints.',
      'Powering with an O.S. Max .46 to .55 glow engine yields crisp 130+ km/h military passes and scale four-point rolls.',
      'SKYNODES UAV stocks factory replacement cowls, canopies, and mechanical retracts across India.'
    ],
    contentHtml: `
      <div class="pilot-briefing">
        <div class="briefing-title">📋 TACTICAL FLIGHT EVALUATION & LOW-WING MASTERY</div>
        <p>The <strong>Pilatus PC-9</strong> is world-renowned as one of the most agile military turboprop trainers ever flown by the Royal Air Force and air forces worldwide. The <a href="/product/sea-3" class="inline-blog-link">Seagull UK-Air Force Pilatus PC-9 60.6" ARF</a> captures that sleek military silhouette with extraordinary fidelity: pre-painted fiberglass cowl, pilot bust, functional scale split-flaps, and provisions for retractable tricycle landing gear.</p>
        <p>Supplied officially in India by <strong>SKYNODES UAV</strong>, every kit is backed by authentic Seagull Models spare parts, GST tax invoices, and priority pilot technical desk assistance.</p>
      </div>

      <h2 id="low-wing-transition">1. Transitioning to Low-Wing Warbirds</h2>
      <p>If you learned on a high-wing trainer like the <a href="/product/sea-4" class="inline-blog-link">Seagull Boomerang V3</a>, the Pilatus PC-9 represents the ideal second or third aircraft. Its low-wing layout has minimal inherent dihedral self-leveling, meaning the aircraft locks into whatever bank angle you command until you deliberately roll it level.</p>

      <h2 id="flap-mixing">2. Setting Up Functional Split-Flaps</h2>
      <p>Unlike standard plain flaps, split-flaps deploy downward from the lower wing surface while the upper airfoil contour remains undisturbed. This generates immense parasitic drag with moderate lift:</p>
      <ul>
        <li><strong>Takeoff Flaps (15°):</strong> Shortens ground roll by 35% without pitch-up moments.</li>
        <li><strong>Landing Flaps (40°):</strong> Permits steep descents over trees and runway obstacles without airspeed runaway.</li>
      </ul>

      <div class="pilot-callout tip">
        <span class="callout-icon">💡</span>
        <div class="callout-body">
          <strong>Elevator Compensation Mix:</strong> Deploying split flaps creates a nose-up pitching moment due to downwash changes on the horizontal stabilizer. On your <a href="/product/rad-1" class="inline-blog-link">Futaba Radio</a>, activate Flap-to-Elevator mixing with <strong>-4% to -6% down-elevator</strong> so the PC-9 stays level when flaps deploy.
        </div>
      </div>

      <h2 id="retract-setup">3. Mechanical Retract Linkages</h2>
      <p>Flying a military warbird with fixed landing gear diminishes scale realism. When installing mechanical retracts:</p>
      <ol>
        <li>Ensure the pushrod is completely straight between the dedicated 180° retract servo and the scissor cam.</li>
        <li>Adjust servo endpoints (ATV) so the mechanical over-center lock engages fully without servo buzzing or current drain.</li>
      </ol>

      <h2 id="engine-pairing">4. Powerplant Selection: Nitro Glow vs 10cc Gas</h2>
      <p>For scale high-speed acoustics, an <a href="/product/eng-1" class="inline-blog-link">O.S. Max .46 AX II or .55AX Nitro Engine</a> provides lightning-fast throttle response and 130+ km/h top speeds. For pilots seeking maximum flight time and fuel economy, a 10cc to 15cc gas engine fits cleanly inside the fiberglass cowl.</p>

      <h2 id="aeo-faq">5. Frequently Asked Questions (Warbird Desk)</h2>
      <div class="aeo-faq-block">
        <div class="aeo-faq-item">
          <h4>Q: How do I avoid tip-stalls on the Pilatus PC-9 during landing?</h4>
          <p><strong>A:</strong> Keep throttle at 20%–25% throughout the base-to-final turn. Do not pull aggressive up-elevator until the aircraft is over the runway threshold.</p>
        </div>
        <div class="aeo-faq-item">
          <h4>Q: Are fixed landing gear struts included with the Seagull PC-9 kit?</h4>
          <p><strong>A:</strong> Yes, heavy-duty fixed wire landing gear is included as standard, with pre-formed mounting bays ready to accept drop-in mechanical or electric retracts.</p>
        </div>
      </div>
    `
  },
  {
    id: 'blog-10',
    slug: 'futaba-sbus-digital-servos-guide',
    title: 'Why Futaba S.BUS Digital Architecture Eliminates Mid-Air Control Failures on Multi-Servo Aircraft',
    excerpt: 'Stop running heavy wire harnesses. How Futaba S.BUS and S-U300 digital servos daisy-chain up to 18 channels down a single serial bus wire with zero signal jitter and packet loss.',
    date: 'Sep 15, 2026',
    publishedAt: '2026-09-15T10:00:00Z',
    author: 'Chief Electronics Specialist P. Joshi',
    authorRole: 'RF Systems & Telemetry Systems Engineer',
    category: 'RADIO & TELEMETRY',
    readTime: '8 min read',
    image: 'https://cdn.shopify.com/s/files/1/1026/5726/1844/files/rad-1-1.jpg?v=1791020058',
    tags: ['Futaba S.BUS', 'Digital Servos', 'S-U300', 'Wiring Harness', 'Telemetry', 'Avionics'],
    relatedCategory: 'radio-receiver',
    relatedProductId: 'acc-1',
    keyTakeaways: [
      'Standard PWM wiring requires 1 signal wire per servo; Futaba S.BUS transmits up to 18 channels serially over 1 three-wire bus.',
      'Digital servos (such as the Futaba S-U300) update their internal motor drive at 300Hz, ensuring instantaneous surface holding stiffness.',
      'Channel programming is stored inside the servo EEPROM, allowing two elevator or aileron servos to share a lead while traveling in opposite directions.',
      'Always use heavy-gauge (20AWG or thicker) power bus leads to prevent brownout voltage sag when multiple digital servos drive simultaneously.',
      'SKYNODES UAV is an authorized source for authentic Futaba telemetry systems and S.BUS hardware in India.'
    ],
    contentHtml: `
      <div class="pilot-briefing">
        <div class="briefing-title">📋 AVIONICS SYSTEM BRIEFING & SERIAL ARCHITECTURE</div>
        <p>In modern multi-servo aircraft—such as giant scale aerobats like the <a href="/product/sea-1" class="inline-blog-link">Decathlon 122" V2</a>, twin-engine scale planes, or commercial UAV platforms—traditional PWM servo wiring creates an unwieldy tangle of 8 to 14 individual extension leads. Each connector represents a failure risk. <strong>Futaba S.BUS (Serial Bus)</strong> simplifies radio control by transmitting all control channels down a single serial digital bus.</p>
        <p><strong>SKYNODES UAV (Deolali Camp, Nashik)</strong> supplies certified Futaba S.BUS receivers, <a href="/product/acc-1" class="inline-blog-link">Futaba S-U300 Digital Servos</a>, and heavy-duty bus cables with full manufacturer warranty and GST tax invoices.</p>
      </div>

      <h2 id="pwm-vs-sbus">1. Traditional PWM Clutter vs S.BUS Simplicity</h2>
      <p>Traditional PWM requires each servo to be connected directly to an individual receiver port with its own power and signal line. If your wing has two ailerons and two split flaps, that requires four separate leads and four receiver ports.</p>
      <p>With <strong>Futaba S.BUS</strong>, a single three-wire digital cable (Positive, Negative, Serial Signal) runs from the receiver (such as the Futaba R3008SB) down the length of the wing or fuselage. Servos are daisy-chained into terminal hubs along the route. Weight savings on giant scale models can exceed 150 to 200 grams!</p>

      <div class="pilot-callout tip">
        <span class="callout-icon">💡</span>
        <div class="callout-body">
          <strong>Digital Address Memory:</strong> Every S.BUS servo (like the <a href="/product/acc-1" class="inline-blog-link">Futaba S-U300 Digital Servo</a>) contains an onboard microprocessor and EEPROM. You assign the servo its channel number using your transmitter or S.BUS programmer. The servo listens to the continuous serial data stream and extracts only its designated commands!
        </div>
      </div>

      <h2 id="digital-precision">2. Why Digital Servos Hold Surfaces Tighter than Analog</h2>
      <p>Analog servos send power pulses to their DC motor only 50 times per second (50Hz). If external aerodynamic air loads push against an aileron between pulses, the surface can deflect, creating sloppy flight tracking and high-speed flutter.</p>
      <p>Digital servos like the <strong>Futaba S-U300</strong> evaluate position and apply motor drive pulses at <strong>300Hz (300 times per second)</strong>. The moment an air load attempts to move the surface by even half a degree, full holding torque is applied instantaneously. This holding stiffness is critical for flutter prevention on high-speed airframes like the <a href="/product/sea-3" class="inline-blog-link">Seagull Pilatus PC-9</a>.</p>

      <h2 id="power-distribution">3. Power Bus Architecture & Brownout Prevention</h2>
      <p>Because multiple high-speed digital servos share a single physical bus wire, total current draw can spike to 5A–8A during violent maneuvers. To ensure complete voltage stability:</p>
      <ul>
        <li>Use 20AWG or 18AWG heavy-duty S.BUS hub cables rather than standard 26AWG wire.</li>
        <li>Pair your S.BUS system with real-time receiver voltage telemetry on your <a href="/product/rad-1" class="inline-blog-link">Futaba 6K Radio</a>.</li>
        <li>Set transmitter telemetry alarms at 5.8V for 2S LiFe setups so you are alerted the instant voltage sags.</li>
      </ul>

      <h2 id="aeo-faq">4. Frequently Asked Questions (Avionics Desk)</h2>
      <div class="aeo-faq-block">
        <div class="aeo-faq-item">
          <h4>Q: Can I connect standard analog servos to a Futaba S.BUS system?</h4>
          <p><strong>A:</strong> Standard analog servos cannot decode serial data directly. However, using a Futaba SBD-1 decoder hub allows standard servos to plug into S.BUS cables.</p>
        </div>
        <div class="aeo-faq-item">
          <h4>Q: Where can I buy genuine Futaba S-U300 digital servos in India?</h4>
          <p><strong>A:</strong> SKYNODES UAV stocks factory-sealed Futaba S-U300 digital servos with express delivery across India and GST commercial invoicing.</p>
        </div>
      </div>
    `
  },
  {
    id: 'blog-11',
    slug: 'rc-flight-line-pit-box-essentials',
    title: 'The Ultimate Flight Line Pit Box: 12V High-Torque Starters, LiPo Glow Ignitors & Fuel Flow Logistics',
    excerpt: 'Never get grounded at the field again. Proven checklist for building a bulletproof field box: geared hand fuel pumps, 12V high-torque starters, glow ignitors, and emergency field repair kits.',
    date: 'Sep 05, 2026',
    publishedAt: '2026-09-05T10:00:00Z',
    author: 'Kartik Sharma (Lead Engine & Propulsion Specialist)',
    authorRole: 'Master Engine Builder & FAI Pylon Specialist',
    category: 'BUILDING TECHNIQUES',
    readTime: '7 min read',
    image: 'https://cdn.shopify.com/s/files/1/1026/5726/1844/files/eng-1-1.jpg?v=1791020055',
    tags: ['Pit Box', 'Flight Line Gear', '12V Starter', 'Glow Ignitor', 'Field Maintenance', 'Fuel Pump'],
    relatedCategory: 'accessories',
    relatedProductId: 'acc-4',
    keyTakeaways: [
      'High-torque 12V DC starters prevent dangerous prop-kickback injuries when starting high-compression glow and gas engines.',
      'CNC aluminum geared rotary hand fuel pumps provide positive flow for both nitro glow and petrol without deteriorating internal seals.',
      'LiPo glow plug ignitors with built-in ammeter LEDs provide instant diagnosis of flooded engines or burned-out plug filaments.',
      'Always stock medium CA glue, accelerator spray, spare glow plugs, and blue Loctite in your flight caddy.',
      'SKYNODES UAV supplies field accessories, starters, and fuel pumps with priority dispatch from Nashik, Maharashtra.'
    ],
    contentHtml: `
      <div class="pilot-briefing">
        <div class="briefing-title">📋 PIT LANE LOGISTICS & FIELD READINESS</div>
        <p>There is nothing more frustrating than packing up your airplane, driving 45 minutes to the RC flying field on a calm Saturday morning, and finding yourself grounded by a dead glow ignitor, a slipping starter, or a cracked fuel fitting. A disciplined, championship-grade <strong>flight line pit box</strong> is the pilot's mobile hangar.</p>
        <p><strong>SKYNODES UAV</strong> supplies flight line hardware, fuel handling gear, and field accessories to individual pilots, club airfields, and engineering colleges across India.</p>
      </div>

      <h2 id="starters">1. The 12V High-Torque Starter: Taming High-Compression Engines</h2>
      <p>Hand-flipping propellers on high-compression engines (like a brand-new <a href="/product/eng-1" class="inline-blog-link">O.S. Max .46 AX II</a> or a 20cc gas engine) risks severe propeller kickback injuries and flooded crankcases.</p>
      <p>A heavy-duty <strong>12V High-Torque Starter</strong> equipped with a durable silicone rubber drive cone delivers instantaneous cranking torque up to 50cc displacement. When operating your starter:</p>
      <ul>
        <li>Never hold the starter spinning continuously against a hydro-locked cylinder! If the prop refuses to turn, remove the glow plug or spark plug, invert the engine, and spin it free of raw fuel.</li>
        <li>Seat the starter cone firmly against the spinner tip before depressing the trigger to prevent scuffing aluminum spinner cones.</li>
      </ul>

      <h2 id="fuel-logistics">2. Fuel Handling: Geared Hand Pumps vs Electric</h2>
      <p>Electric fuel pumps can suffer from vapor lock in extreme Indian summer heat and internal switch corrosion. A <strong>CNC Aluminum Geared Rotary Hand Fuel Pump</strong> provides bulletproof, lifetime reliability:</p>
      <ul>
        <li>Direct gear drive delivers high volume per crank rotation (filling an 8oz tank in under 20 seconds).</li>
        <li>Fuel-proof Viton internal seals work seamlessly with both 15% nitromethane glow fuel and gasoline petrol mixes.</li>
        <li>Always install an inline sintered bronze filter between the fuel can pickup tube and the pump to prevent dirt from entering carburetors.</li>
      </ul>

      <div class="pilot-callout tip">
        <span class="callout-icon">💡</span>
        <div class="callout-body">
          <strong>Glow Plug Diagnostic Trick:</strong> Modern <strong>LiPo Glow Starters with LED current indicators</strong> double as diagnostic tools. When attached to the glow plug: a bright LED indicates healthy current draw; a dead unlit LED warns that the filament is burnt out; a dim pulsing LED signals a cold, flooded plug that needs clearing!
        </div>
      </div>

      <h2 id="field-caddy-checklist">3. Emergency Flight Line Caddy Checklist</h2>
      <p>Keep these five items in your top drawer at all times:</p>
      <ol>
        <li><strong>Adhesives:</strong> 1 bottle of Medium CA glue + 1 can of CA kicker spray for 60-second wooden airframe emergency field fixes.</li>
        <li><strong>Fasteners:</strong> Assorted M3 and M4 machine screws, nylon lock nuts, and blue Loctite 242.</li>
        <li><strong>Propeller Wrench:</strong> A 10mm/12mm deep-socket wrench to verify prop nut tightness before every single flight.</li>
        <li><strong>Spare Plugs:</strong> 2x O.S. #8 glow plugs or 1x CM6 spark plug for gas engines.</li>
      </ol>

      <h2 id="aeo-faq">4. Frequently Asked Questions (Field Gear Desk)</h2>
      <div class="aeo-faq-block">
        <div class="aeo-faq-item">
          <h4>Q: What 12V battery should I use to power an electric starter?</h4>
          <p><strong>A:</strong> A compact 3S 2200mAh LiPo battery (11.1V–12.6V) or a small 12V 7Ah sealed lead-acid (SLA) battery strapped to the starter provides hundreds of engine starts on a single charge.</p>
        </div>
        <div class="aeo-faq-item">
          <h4>Q: Can silicone fuel tubing be used for gasoline engines?</h4>
          <p><strong>A:</strong> No! Silicone tubing dissolves in gasoline within 48 hours, turning gummy and clogging carburetors. Always use yellow Tygon (F-4040-A) or polyurethane tubing for petrol setups.</p>
        </div>
      </div>
    `
  },
  {
    id: 'blog-12',
    slug: 'thick-balsa-wood-carving-and-formers-guide',
    title: 'Heavy Balsa Engineering: 4mm to 15mm AAA Balsa Planks for Formers, Engine Firewalls & Cowl Blocks',
    excerpt: 'Beyond thin wing sheeting: master the structural use of thick 4mm, 6mm, 10mm, and 15mm AAA balsa planks. Techniques for laminated engine bulkheads, razor plane shaping, and hollowed cowl blocks.',
    date: 'Aug 20, 2026',
    publishedAt: '2026-08-20T10:00:00Z',
    author: 'Build Specialist A. Deshmukh',
    authorRole: 'Master Craftsman & Scale Aircraft Modeler',
    category: 'BUILDING TECHNIQUES',
    readTime: '7 min read',
    image: 'https://cdn.shopify.com/s/files/1/1026/5726/1844/files/balsa-sheet-1.jpg?v=1791020064',
    tags: ['Balsa Wood', 'Heavy Planks', 'Scratch Building', 'Cowl Carving', 'Structural Formers', 'Woodworking'],
    relatedCategory: 'balsa-wood',
    relatedProductId: 'bal-7',
    keyTakeaways: [
      '4mm and 6mm balsa sheets are ideal for cutting fuselage formers, tailplane cores, and internal fuselage doublers.',
      '10mm, 12mm, and 15mm balsa blocks can be shaped with Japanese razor planes into aerodynamically fair engine cowls and wing tips.',
      'Carve outside contours first while the block is solid, then hollow out the interior using a rotary sanding drum to save up to 65% weight.',
      'For high-vibration firewalls, laminate 5mm or 6mm balsa cores between 1.5mm aircraft birch plywood sheets with 30-minute epoxy.',
      'SKYNODES UAV stocks certified AAA heavy balsa planks from 4mm up to 15mm with 100% damage-free shipping across India.'
    ],
    contentHtml: `
      <div class="pilot-briefing">
        <div class="briefing-title">📋 MASTER CRAFTSMAN WORKSHOP BRIEFING</div>
        <p>While lightweight 1.5mm and 2mm balsa sheets dominate wing rib capstrips and curved sheeting (as covered in our <a href="/blog/balsa-wood-density-guide" class="inline-blog-link">Balsa Wood Density & Grain Cuts Guide</a>), building true scale masterpieces requires working with heavy structural balsa planks ranging from <strong>4mm up to 15mm thickness</strong>.</p>
        <p><strong>SKYNODES UAV (Deolali Camp, Nashik)</strong> maintains dedicated stocks of <a href="/product/bal-7" class="inline-blog-link">Heavy Structural Balsa Planks (4mm to 15mm)</a>, carefully seasoned to eliminate warping and dispatched across India in rigid wooden armor packaging.</p>
      </div>

      <h2 id="thickness-guide">1. Selecting the Right Thickness for Every Airframe Location</h2>
      <ul>
        <li><strong>4mm Balsa Sheet:</strong> The sweet spot for elevator control surfaces, rudder cores, and intermediate fuselage bulkheads where torsional rigidity without flutter is demanded.</li>
        <li><strong>5mm to 6mm Balsa Sheet:</strong> Structural wing root doublers, landing gear bay floor supports, and tailplane trailing edges.</li>
        <li><strong>8mm to 10mm Balsa Sheet:</strong> Solid carved wingtips, nose hatch cheek blocks, and spinner ring backing plates.</li>
        <li><strong>12mm to 15mm Balsa Plank Blocks:</strong> Engine cowls for round-nose radial designs, scale wheel pants, and hollowed nacelles.</li>
      </ul>

      <h2 id="cowl-carving">2. Carving Nose Cowls & Wingtips: The Solid-to-Hollow Rule</h2>
      <p>Many scratch-builders avoid carving solid balsa blocks because they fear the resulting nose cone will make the aircraft excessively nose-heavy (complicating your <a href="/blog/cg-balancing-and-lateral-trimming" class="inline-blog-link">Center of Gravity Balancing</a>). The secret lies in the two-stage carving method:</p>

      <div class="pilot-callout tip">
        <span class="callout-icon">🪚</span>
        <div class="callout-body">
          <strong>The Two-Stage Carving Method:</strong><br />
          1. <strong>Carve the Exterior Solid:</strong> Tack-glue the 10mm or 15mm balsa block to the firewall using two tiny drops of CA glue. Use a razor plane to rough-shape the outside radius, following templates printed from your aircraft plans. Sand smooth with 150-grit sandpaper.<br />
          2. <strong>Pop Off & Hollow the Interior:</strong> Slide a razor blade behind the block to pop the tack joint. Use a high-speed rotary tool with a coarse sanding drum to grind out the internal wood until a uniform 2.5mm to 3mm wall thickness remains. This hollow shell removes over 65% of the block's mass while retaining complete aerodynamic strength!
        </div>
      </div>

      <h2 id="composite-bulkheads">3. Composite Balsa-Ply Sandwich Firewalls</h2>
      <p>High-torque gas engines like the <a href="/product/eng-2" class="inline-blog-link">DLE 65cc Gas Engine</a> exert massive shear stresses across the mounting firewall. To create an ultra-stiff, vibration-damping bulkhead:</p>
      <ol>
        <li>Take a 6mm AAA C-grain balsa core sheet.</li>
        <li>Bond 1.5mm 5-ply aircraft birch plywood to both the front and back faces using slow-cure 30-minute structural epoxy.</li>
        <li>Clamp firmly between flat granite or heavy MDF boards for 24 hours.</li>
      </ol>
      <p>The resulting composite sandwich gives you the extreme flexural rigidity of heavy plywood with the acoustic and vibration-damping advantages of cellular balsa wood!</p>

      <h2 id="aeo-faq">4. Frequently Asked Questions (Scratch Building Desk)</h2>
      <div class="aeo-faq-block">
        <div class="aeo-faq-item">
          <h4>Q: How can I cut thick 10mm to 15mm balsa planks cleanly without crushing the wood fibers?</h4>
          <p><strong>A:</strong> Never force a utility knife through thick balsa in one pass. Use a fresh #11 scalpel blade or Japanese razor saw, making multiple light, successive score lines along a steel straightedge.</p>
        </div>
        <div class="aeo-faq-item">
          <h4>Q: What glue provides the strongest bond for heavy balsa structural bulkheads?</h4>
          <p><strong>A:</strong> For structural formers and landing gear blocks, 30-minute slow-cure epoxy provides superior gap-filling strength and fuel resistance compared to thin CA adhesives.</p>
        </div>
      </div>
    `
  },
  {
    id: 'blog-13',
    slug: 'sae-aero-design-india-balsa-engine-radio-buying-guide',
    title: 'SAE Aero Design & College UAV Competition India: Complete Balsa Wood, Engine & Futaba Radio Buying Guide (18% GST ITC)',
    excerpt: 'A practical procurement and build blueprint for Indian engineering colleges competing in SAE Aero Design & AIAA DBF: choosing contest balsa, O.S. propulsion, Futaba 2.4GHz radios, and claiming 18% GST Input Tax Credit.',
    date: 'Dec 12, 2026',
    publishedAt: '2026-12-12T10:00:00Z',
    author: 'Kartik Sharma (Lead Engine & Propulsion Specialist)',
    authorRole: 'Master Engine Builder & FAI Pylon Specialist',
    category: 'B2B & Competitions',
    readTime: '9 min read',
    image: '/images/products/balsa-sheet-1.jpg',
    tags: ['SAE Aero Design India', 'College UAV Project', 'Balsa Wood', '18% GST Invoice', 'O.S. Max Engine', 'Futaba Radio'],
    relatedCategory: 'balsa-wood',
    relatedProductId: 'bal-1',
    toc: [
      { id: 'college-reality', title: 'Why Most College UAV Teams Lose Marks Before Takeoff' },
      { id: 'balsa-selection', title: '1. Airframe Wood Matrix: Choosing AAA Contest Balsa' },
      { id: 'propulsion-radio', title: '2. Powerplant & Fail-Safe 2.4GHz Radio Selection' },
      { id: 'gst-procurement', title: '3. Institutional Procurement & 18% GST Tax Invoices' },
      { id: 'aeo-faq', title: '4. Frequently Asked Questions (Student & Lab Desk)' }
    ],
    keyTakeaways: [
      'Use AAA Contest Grade C-grain balsa (2mm & 3mm) for high-lift wing spars and ribs to cut empty airframe weight by 18-24%.',
      'Always pair competition builds with WPC-compliant 2.4GHz Futaba T-FHSS systems and a dedicated Futaba BR-4000 field checker.',
      'SKYNODES UAV issues 100% compliant B2B 18% GST Tax Invoices (HSN-verified) for IITs, NITs, and private engineering colleges across India.'
    ],
    faqs: [
      {
        q: 'Does SKYNODES UAV provide official 18% GST Tax Invoices for college SAE Aero Design teams?',
        a: 'Yes. At checkout, simply select the B2B / Business GSTIN option and enter your college, trust, or company GSTIN. You receive an instant HSN-compliant B2B Tax Invoice eligible for 18% Input Tax Credit (ITC).'
      },
      {
        q: 'How many balsa wood sheets should a college aero team order for one prototype and one competition airframe?',
        a: 'We recommend ordering at least 10 to 15 sheets mixing 2mm, 3mm, and 6mm thicknesses. Every balsa order at SKYNODES UAV requires a minimum of 5 sheets so we can sandwich them inside rigid wooden armor boards for zero transit warping.'
      },
      {
        q: 'Which radio transmitter is safest for crowded Indian university competition airfields?',
        a: 'The Futaba 6K 8-Channel 2.4GHz T-FHSS system with R3008SB telemetry receiver offers rock-solid frequency hopping and real-time receiver battery voltage telemetry, preventing brownouts during heavy payload climbs.'
      }
    ],
    contentHtml: `
      <div id="college-reality" class="pilot-briefing">
        <div class="briefing-title">📋 WORKSHOP NOTES: LESSONS FROM SUPPORTING 40+ INDIAN UNIVERSITY TEAMS</div>
        <p>Every January and February at our Deolali Camp workshop in Nashik, our phone rings nonstop with urgent calls from SAE Aero Design and AIAA DBF student teams across Pune, Chennai, Bengaluru, and Kanpur.</p>
        <p>Almost every crisis comes down to the same two mistakes: buying warped local hardware-store balsa that snaps on the first payload drop test, or waiting until the last week to source genuine <a href="/product/eng-1" class="inline-blog-link">O.S. Max nitro engines</a> and legal 2.4GHz radios with proper college GST billing.</p>
      </div>

      <h2 id="balsa-selection">1. Airframe Wood Matrix: Choosing AAA Contest Balsa</h2>
      <p>In payload-lifting competitions governed by <a href="https://www.sae.org/attend/student-events/sae-aero-design" target="_blank" rel="noopener noreferrer" class="inline-blog-link">SAE International Aero Design rules</a>, every 100 grams of excess structural wood directly steals 100 grams of scored payload.</p>
      <p>During our bench sorting in Nashik, we weigh individual 100mm × 1000mm sheets to separate light A-grain sheets from stiff quarter-sawn C-grain sheets. Here is the exact thickness breakdown our competition teams order:</p>

      <h3>Recommended Sheet Thicknesses by Structural Zone</h3>
      <ul>
        <li><strong><a href="/product/bal-1" class="inline-blog-link">Balsa Sheet 2 mm (₹259)</a>:</strong> Ideal for D-tube leading-edge wing sheeting, rib capstrips, and lightweight fuselage turtle decks.</li>
        <li><strong><a href="/product/bal-2" class="inline-blog-link">Balsa Sheet 3 mm (₹309)</a>:</strong> The go-to thickness for laser-cut airfoil wing ribs, vertical stabilizer cores, and shear webs.</li>
        <li><strong><a href="/product/bal-7" class="inline-blog-link">Balsa Sheet 10 mm (₹779)</a>:</strong> Used for carved wingtips, fuselage nose blocks, and solid tailplane leading edges.</li>
      </ul>

      <div class="pilot-callout tip">
        <span class="callout-icon">📦</span>
        <div class="callout-body">
          <strong>Monsoon &amp; Courier Protection Rule:</strong> Balsa is hygroscopic—humidity in coastal cities like Mumbai and Chennai can warp thin sheets overnight. Keep sheets flat under a heavy plywood board until cutting, and remember our <strong>5-sheet minimum order</strong> ensures rigid sandwich-board transit armor across India.
        </div>
      </div>

      <h2 id="propulsion-radio">2. Powerplant &amp; Fail-Safe 2.4GHz Radio Selection</h2>
      <p>For Regular Class or fuel-restricted propulsion brackets, reliability beats peak dyno numbers every single time. A flameout at the end of the runway costs you an entire round.</p>

      <table>
        <thead>
          <tr>
            <th>Component</th>
            <th>Recommended Gear</th>
            <th>Why It Wins Competitions</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Nitro Powerplant</strong></td>
            <td><a href="/product/eng-1" class="inline-blog-link">O.S. Max 0.46 AX II</a></td>
            <td>1.65 HP @ 16,000 RPM with ABL liner; holds steady needle in 38°C Indian afternoon heat.</td>
          </tr>
          <tr>
            <td><strong>Radio Transmitter</strong></td>
            <td><a href="/product/rad-1" class="inline-blog-link">Futaba 6K 8-Channel 2.4GHz</a></td>
            <td>8 channels for dual aileron, flaps, payload release &amp; telemetry; DGCA/WPC compliant.</td>
          </tr>
          <tr>
            <td><strong>Field Diagnostics</strong></td>
            <td><a href="/product/acc-14" class="inline-blog-link">Futaba BR-4000 Checker</a></td>
            <td>Verifies LiPo/LiFe receiver pack health &amp; servo centering before technical inspection.</td>
          </tr>
          <tr>
            <td><strong>Ignition Spare</strong></td>
            <td><a href="/product/acc-13" class="inline-blog-link">O.S. Glow Plug No. 8</a></td>
            <td>Carry at least 3 genuine Japanese plugs in your pit box before competition day.</td>
          </tr>
        </tbody>
      </table>

      <h2 id="gst-procurement">3. Institutional Procurement &amp; 18% GST Tax Invoices</h2>
      <p>College faculty advisors and accounts departments reject handwritten bills from unverified sellers. On SKYNODES UAV, every product carries verified HSN codes (such as <strong>HSN 44123930</strong> for balsa and <strong>HSN 95030020</strong> for engines).</p>
      <p>When your team checks out using your institution's 15-digit GSTIN, our billing rail generates a formal <strong>B2B Tax Invoice</strong> with CGST/SGST (Maharashtra) or IGST (outside Maharashtra) split clearly for hassle-free reimbursement.</p>

      <h2 id="aeo-faq">4. Frequently Asked Questions (Student &amp; Lab Desk)</h2>
      <div class="aeo-faq-block">
        <div class="aeo-faq-item">
          <h4>Q: Does SKYNODES UAV provide official 18% GST Tax Invoices for college SAE Aero Design teams?</h4>
          <p><strong>A:</strong> Yes. Select the B2B GSTIN checkbox at checkout and enter your college or company GSTIN to receive an instant HSN-verified Tax Invoice eligible for 18% Input Tax Credit.</p>
        </div>
        <div class="aeo-faq-item">
          <h4>Q: How quickly can balsa sheets and Futaba radios reach Pune, Chennai, or Bengaluru?</h4>
          <p><strong>A:</strong> All stocked airframes, balsa bundles, and electronics dispatch within 24 hours from our Nashik hub via insured air courier, reaching major metro campuses within 24–72 hours.</p>
        </div>
      </div>
    `
  },
  {
    id: 'blog-14',
    slug: 'os-max-46-ax-ii-vs-65-ax-nitro-engine-comparison-india',
    title: 'O.S. Max .46 AX II vs .65 AX: Which Nitro Engine Fits Your Trainer or Aerobatic ARF in India?',
    excerpt: 'Side-by-side bench comparison of the O.S. Max 0.46 AX II and O.S. MAX-65AX nitro engines—weight, muffler fitment, propeller sizing, fuel consumption, and exact airframe matching.',
    date: 'Dec 12, 2026',
    publishedAt: '2026-12-12T11:00:00Z',
    author: 'Rohan Kulkarni (Senior Avionics & Telemetry Engineer)',
    authorRole: '2.4GHz Telemetry & Nitro Powertrain Engineer',
    category: 'Engine Tuning',
    readTime: '8 min read',
    image: '/images/products/eng-2-1.jpg',
    tags: ['O.S. Max 46 AX II', 'O.S. Max 65AX', 'Nitro Engine Comparison', 'RC Airplane Engine India'],
    relatedCategory: 'engine',
    relatedProductId: 'eng-1',
    toc: [
      { id: 'bench-verdict', title: 'Bench Verdict: Don’t Over-Power a .40 Trainer' },
      { id: 'spec-showdown', title: '1. O.S. .46 AX II vs .65 AX Spec Comparison' },
      { id: 'airframe-matching', title: '2. Matching Engine to Airframe Size & Weight' },
      { id: 'heat-tuning', title: '3. Tuning ABL Liners in Indian Summer Heat' },
      { id: 'aeo-faq', title: '4. Frequently Asked Questions (Engine Selection)' }
    ],
    keyTakeaways: [
      'Choose the O.S. Max .46 AX II (378g, 1.65 HP) for .40-.46 trainers like the Seagull Boomerang V3 and 55-62" sport planes.',
      'Step up to the O.S. MAX-65AX (497g, 1.73 HP) when flying .60-size warbirds, heavy scale models, or high-altitude fields.',
      'Both engines use O.S. Japan’s Advanced Bimetallic Liner (ABL) and run cleanly on 10%-15% nitro glow fuel with an O.S. No. 8 plug.'
    ],
    faqs: [
      {
        q: 'Can I install the O.S. MAX-65AX on a .46 size trainer airplane?',
        a: 'No, we strongly advise against it. At 497g (plus muffler), the 65AX adds over 120g to the nose and swings a 12-14 inch prop that can cause ground clearance issues and excessive wing loading on a .46 trainer.'
      },
      {
        q: 'What is the difference between the O.S. MAX-65AX E-4050 and E-4010A variants?',
        a: 'The core engine is identical; the E-4050 includes O.S.’s newer multi-chamber Power Box quiet silencer for noise-restricted flying clubs, while the E-4010A features a classic expansion chamber muffler.'
      },
      {
        q: 'Which glow plug works best for both .46 AX II and .65AX in India?',
        a: 'The genuine Japanese O.S. Glow Plug No. 8 (Medium-Hot) is the factory-recommended standard for both engines across 10% to 15% nitromethane fuel.'
      }
    ],
    contentHtml: `
      <div id="bench-verdict" class="pilot-briefing">
        <div class="briefing-title">📋 TEST-BENCH VERDICT FROM NASHIK</div>
        <p>Almost every week, pilots ask us whether they should buy the <a href="/product/eng-1" class="inline-blog-link">O.S. Max 0.46 AX II</a> or jump straight to the larger <a href="/product/eng-2" class="inline-blog-link">O.S. MAX-65AX</a> for "extra safety power."</p>
        <p>From running dozens of both engines on our Nashik test stand, the answer is simple: over-engining a light trainer makes landings fast and twitchy, while under-engining a heavy .60 warbird leaves you struggling on hot afternoons. Here is how to pick the right one.</p>
      </div>

      <h2 id="spec-showdown">1. O.S. .46 AX II vs .65 AX Spec Comparison</h2>
      <p>Both powerplants are manufactured by <a href="https://www.os-engines.co.jp/" target="_blank" rel="noopener noreferrer" class="inline-blog-link">O.S. Engines in Japan</a> using their signature ABL (Advanced Bimetallic Liner) cylinder technology, which eliminates heavy piston rings and delivers crisp transition.</p>

      <table>
        <thead>
          <tr>
            <th>Specification</th>
            <th>O.S. Max 0.46 AX II</th>
            <th>O.S. MAX-65AX (E-4050)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Displacement</strong></td>
            <td>7.45 cc (0.455 cu in)</td>
            <td>10.63 cc (0.649 cu in)</td>
          </tr>
          <tr>
            <td><strong>Max Output</strong></td>
            <td>1.65 HP @ 16,000 RPM</td>
            <td>1.73 HP @ 16,000 RPM (Higher Torque)</td>
          </tr>
          <tr>
            <td><strong>Bare Engine Weight</strong></td>
            <td>378 g</td>
            <td>497 g</td>
          </tr>
          <tr>
            <td><strong>Recommended Props</strong></td>
            <td>10.5x6, 11x6, 11x7, 12x4</td>
            <td>12x6, 13x6, 13x7, 14x6</td>
          </tr>
          <tr>
            <td><strong>Silencer Included</strong></td>
            <td>E-3071 Quiet Silencer</td>
            <td>E-4050 Power Box (or <a href="/product/eng-3" class="inline-blog-link">E-4010A</a>)</td>
          </tr>
          <tr>
            <td><strong>Ideal Airframe Class</strong></td>
            <td>.40–.46 Trainers &amp; Sport (1.5m–1.6m)</td>
            <td>.60–.65 Scale Warbirds &amp; Aerobats (1.6m–1.8m)</td>
          </tr>
        </tbody>
      </table>

      <h2 id="airframe-matching">2. Matching Engine to Airframe Size &amp; Weight</h2>
      <h3>When to Pick the O.S. Max 0.46 AX II</h3>
      <p>If your flying weight is between 2.2 kg and 2.8 kg—such as a <a href="/product/sea-3" class="inline-blog-link">Seagull Pilatus PC-9</a> or a classic high-wing trainer—the .46 AX II balances cleanly without adding tail lead.</p>
      <p>An 11×6 propeller gives you effortless 45-degree climb-outs and gentle, predictable idle speeds on final approach.</p>

      <h3>When to Pick the O.S. MAX-65AX</h3>
      <p>If your ARF kit specifies a .60 two-stroke or .91 four-stroke (3.2 kg to 4.2 kg flying weight), the 65AX drops directly into standard .60 engine mount footprints while swinging 13-inch and 14-inch propellers with authority.</p>

      <h2 id="heat-tuning">3. Tuning ABL Liners in Indian Summer Heat</h2>
      <p>In cities like Nagpur, Pune, and Hyderabad where runway tarmac temperatures cross 40°C, lean tuning is the #1 killer of nitro sleeves. Always follow our <a href="/blog/how-to-break-in-nitro-engine" class="inline-blog-link">4-cycle rich break-in protocol</a> first.</p>
      <p>After peaking your high-speed needle on the ground, back it out (richen) by <strong>250 to 300 RPM</strong> before launch so the engine stays cool in vertical climbs.</p>

      <h2 id="aeo-faq">4. Frequently Asked Questions (Engine Selection)</h2>
      <div class="aeo-faq-block">
        <div class="aeo-faq-item">
          <h4>Q: Can I install the O.S. MAX-65AX on a .46 size trainer airplane?</h4>
          <p><strong>A:</strong> No. The 65AX is over 120g heavier and swings a 12-14 inch prop that can strike the ground on .46 landing gear and make the nose overly heavy.</p>
        </div>
        <div class="aeo-faq-item">
          <h4>Q: Which glow plug works best for both .46 AX II and .65AX in India?</h4>
          <p><strong>A:</strong> Use the genuine <a href="/product/acc-13" class="inline-blog-link">O.S. Glow Plug No. 8</a> with 10%-15% nitromethane fuel containing 18%-20% castor/synthetic oil.</p>
        </div>
      </div>
    `
  },
  {
    id: 'blog-15',
    slug: 'dle-20cc-vs-dle-65cc-gas-engine-setup-guide-india',
    title: 'DLE 20cc vs DLE 65cc Petrol Engine Setup: Propellers, CDI Battery, 30:1 Fuel Mix & Firewall Guide India',
    excerpt: 'Everything Indian giant-scale pilots need to install, fuel, and tune DLE 20cc and DLE 65cc gasoline engines safely—including Indian 2T oil ratios, CDI voltage, and vibration proofing.',
    date: 'Dec 12, 2026',
    publishedAt: '2026-12-12T12:00:00Z',
    author: 'Kartik Sharma (Lead Engine & Propulsion Specialist)',
    authorRole: 'Master Engine Builder & FAI Pylon Specialist',
    category: 'Engine Tuning',
    readTime: '9 min read',
    image: '/images/products/eng-3-1.jpg',
    tags: ['DLE 20cc Gas Engine', 'DLE 65cc Gas Engine', 'Petrol RC Engine India', '30:1 Fuel Mix', 'CDI Ignition'],
    relatedCategory: 'engine',
    relatedProductId: 'eng-5',
    toc: [
      { id: 'petrol-shift', title: 'Why Indian Pilots Are Switching from Glow to Petrol' },
      { id: 'dle-comparison', title: '1. DLE 20cc vs DLE 65cc: Specs & Airframe Fit' },
      { id: 'fuel-cdi', title: '2. Indian Petrol 30:1 Fuel Mix & CDI Battery Rules' },
      { id: 'firewall-prep', title: '3. Firewall Reinforcement & Loctite Checklist' },
      { id: 'aeo-faq', title: '4. Frequently Asked Questions (Gas Engine Setup)' }
    ],
    keyTakeaways: [
      'The DLE 20cc (820g, 2.5 HP) drops straight into .90–1.20 nitro airframes and cuts per-flight fuel cost by over 80%.',
      'Always use 30:1 unleaded petrol + high-grade 2T synthetic oil (25:1 for the first 2-3 break-in tanks) in Indian climates.',
      'Power the DLE microprocessor CDI unit with a dedicated 2S LiFe (6.6V) or 2S LiPo (7.4V) battery kept physically isolated from your Futaba receiver.'
    ],
    faqs: [
      {
        q: 'Can the DLE 20cc replace a 0.90 to 1.20 nitro glow engine?',
        a: 'Yes! DLE engineered the 20cc beam mount spacing to match classic .90-1.20 glow mounts, making petrol conversions straightforward with massive fuel savings.'
      },
      {
        q: 'What petrol and oil ratio should I use for DLE engines in India?',
        a: 'Mix clean unleaded Indian pump petrol (91+ octane) with quality 2T synthetic oil at 25:1 for the first 2-3 break-in tanks, then switch to 30:1 for regular flying.'
      },
      {
        q: 'Can I share one battery for both the Futaba receiver and the DLE CDI ignition?',
        a: 'Never share a battery. High-voltage spark ignition can inject RF noise back through shared power leads; always run a separate battery and optical kill switch for the CDI.'
      }
    ],
    contentHtml: `
      <div id="petrol-shift" class="pilot-briefing">
        <div class="briefing-title">📋 WORKSHOP BRIEFING: CUTTING FUEL COSTS BY 80% IN INDIA</div>
        <p>With imported methanol nitro fuel getting pricier and harder to ship across Indian states, giant-scale flyers are moving rapidly to electronic-ignition petrol engines.</p>
        <p>Whether you are converting a 1.20-size sport plane with the <a href="/product/eng-5" class="inline-blog-link">DLE 20cc Gas Engine</a> or powering an 88-inch 3D monster with the <a href="/product/eng-4" class="inline-blog-link">DLE 65cc Gas Engine</a>, proper fuel mixing and CDI wiring make the difference between one-flip starts and dead-stick landings.</p>
      </div>

      <h2 id="dle-comparison">1. DLE 20cc vs DLE 65cc: Specs &amp; Airframe Fit</h2>
      <table>
        <thead>
          <tr>
            <th>Parameter</th>
            <th>DLE 20cc Gas Engine</th>
            <th>DLE 65cc Gas Engine</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Output</strong></td>
            <td>2.5 HP @ 9,000 RPM</td>
            <td>8.5 HP @ 8,500 RPM</td>
          </tr>
          <tr>
            <td><strong>Total Weight</strong></td>
            <td>820 g (Rear Exhaust)</td>
            <td>1,450 g (With Standoffs)</td>
          </tr>
          <tr>
            <td><strong>Recommended Props</strong></td>
            <td>14×10, 15×8, 16×6, 17×6</td>
            <td>23×10, 24×8, 24×10</td>
          </tr>
          <tr>
            <td><strong>Airframe Span</strong></td>
            <td>65" – 73" (.90–1.20 Glow Equivalent)</td>
            <td>85" – 122" (e.g. <a href="/product/sea-1" class="inline-blog-link">Seagull Decathlon 122"</a>)</td>
          </tr>
        </tbody>
      </table>

      <h2 id="fuel-cdi">2. Indian Petrol 30:1 Fuel Mix &amp; CDI Battery Rules</h2>
      <p>Always buy fresh unleaded petrol in a clean jerrycan—never mix petrol containing water condensation. During the first 2 to 3 tanks on the ground stand, mix at <strong>25:1</strong> (40 ml 2T synthetic oil per 1 liter petrol).</p>
      <p>Once the piston ring seats cleanly, transition to <strong>30:1</strong> (33 ml oil per 1 liter petrol) for crisp throttle response and clean spark plugs.</p>

      <h3>CDI Ignition Isolation</h3>
      <p>DLE’s microprocessor CDI accepts <strong>4.8V to 8.4V</strong> directly. Keep the CDI module and spark plug boot at least 15 cm away from your <a href="/product/rad-3" class="inline-blog-link">Futaba R3008SB receiver</a> and use a separate 2S LiFe pack with an optical ignition kill switch.</p>

      <h2 id="firewall-prep">3. Firewall Reinforcement &amp; Loctite Checklist</h2>
      <p>Single-cylinder gas engines produce far stronger low-RPM torque pulses than glow engines. Before bolting a DLE 65cc onto aluminum standoffs, reinforce your firewall using our <a href="/blog/thick-balsa-wood-carving-and-formers-guide" class="inline-blog-link">balsa-ply composite sandwich method</a> and pin the firewall box with triangle stock.</p>
      <p>Apply medium-strength blue threadlocker to every metal-to-metal standoff and muffler bolt, and inspect prop hub bolts every 5 flights.</p>

      <h2 id="aeo-faq">4. Frequently Asked Questions (Gas Engine Setup)</h2>
      <div class="aeo-faq-block">
        <div class="aeo-faq-item">
          <h4>Q: Can the DLE 20cc replace a 0.90 to 1.20 nitro glow engine?</h4>
          <p><strong>A:</strong> Yes. Its beam-mount dimensions match classic .90–1.20 glow mounts, letting you upgrade existing airframes to low-cost petrol power.</p>
        </div>
        <div class="aeo-faq-item">
          <h4>Q: What fuel mixture should I use for DLE engines in India?</h4>
          <p><strong>A:</strong> Run 25:1 petrol-to-2T-oil for break-in (first 2-3 tanks), then 30:1 unleaded petrol with synthetic 2T oil for everyday flying.</p>
        </div>
      </div>
    `
  },
  {
    id: 'blog-16',
    slug: 'genuine-os-glow-plug-no-8-and-propellers-guide-india',
    title: 'Genuine O.S. Glow Plug No. 8 & RC Propellers Guide India: Avoiding Fakes, Lean Burnouts & Prop Strike Failures',
    excerpt: 'How to spot counterfeit glow plugs in India, read filament diagnostics after a flameout, and match 2-blade & 3-blade propeller pitch to your nitro or petrol RC airplane.',
    date: 'Dec 12, 2026',
    publishedAt: '2026-12-12T13:00:00Z',
    author: 'Vikram Joshi (Senior Flight Line & Airframe Specialist)',
    authorRole: 'Field Maintenance & Pit Equipment Lead',
    category: 'Field Operations',
    readTime: '7 min read',
    image: '/images/products/acc-13-1.jpg',
    tags: ['O.S. Glow Plug No. 8', 'RC Propellers India', 'Nitro Engine Flameout', 'Glow Plug Diagnostics'],
    relatedCategory: 'accessories',
    relatedProductId: 'acc-13',
    toc: [
      { id: 'fake-plugs', title: 'The #1 Cause of Unexplained Flameouts at Indian Clubs' },
      { id: 'filament-read', title: '1. Reading Your Glow Plug Filament Like a Mechanic' },
      { id: 'prop-sizing', title: '2. Propeller Diameter vs Pitch: Speed vs Thrust' },
      { id: 'pit-habits', title: '3. Prop Balancing & Field Safety Habits' },
      { id: 'aeo-faq', title: '4. Frequently Asked Questions (Glow Plugs & Props)' }
    ],
    keyTakeaways: [
      'Genuine Japanese O.S. Glow Plug No. 8 uses a platinum-alloy catalytic element that resists thermal shock far better than cheap clones.',
      'A frosted, distorted, or melted coil indicates an overly lean high-speed needle or excessive nitro %—richen 2-3 clicks immediately.',
      'Always balance new wooden and composite propellers before mounting; unbalanced props destroy crankshaft bearings and cause radio vibration.'
    ],
    faqs: [
      {
        q: 'Why does my glow plug coil burn out after only 2 flights?',
        a: 'Repeated burnout is almost always caused by running the high-speed needle too lean, using an ignitor over 1.5V, or fitting a counterfeit plug with inferior filament alloy.'
      },
      {
        q: 'What does propeller size 11x6 mean on an RC airplane?',
        a: '11 is the propeller diameter in inches, and 6 is the theoretical forward pitch (inches traveled per revolution). Higher pitch gives higher top speed; larger diameter gives stronger climb thrust.'
      },
      {
        q: 'Which engines use the O.S. Glow Plug No. 8?',
        a: 'The O.S. No. 8 (1/4-32 UNEF thread) is the universal Medium-Hot plug for nearly all 2-stroke nitro engines from .15 to .91 size, including O.S. Max .46 AX II and .65AX.'
      }
    ],
    contentHtml: `
      <div id="fake-plugs" class="pilot-briefing">
        <div class="briefing-title">📋 FIELD LINE REPORT: WHY ONE ₹889 PART SAVES A ₹30,000 AIRFRAME</div>
        <p>Nothing ruins a Sunday morning drive to the flying field faster than an engine that refuses to hold idle—or worse, quits at 50 feet right after takeoff.</p>
        <p>Nine times out of ten when pilots bring us a "bad engine" at our Nashik workshop, the engine is completely healthy. The real culprit is either a cheap counterfeit glow plug with a weak filament or an unbalanced propeller chewing up front bearing seals.</p>
      </div>

      <h2 id="filament-read">1. Reading Your Glow Plug Filament Like a Mechanic</h2>
      <p>The <a href="/product/acc-13" class="inline-blog-link">O.S. Glow Plug No. 8</a> works via a catalytic chemical reaction between its platinum-alloy coil and methanol vapor. After unscrewing a plug, inspect the coil under sunlight:</p>
      <ul>
        <li><strong>Shiny &amp; Intact Coil:</strong> Ideal needle setting and healthy oil lubrication. Keep flying!</li>
        <li><strong>Frosted / Grey &amp; Distorted Coil:</strong> Engine is running too lean or overheating. Open the high-speed needle 2–3 clicks immediately.</li>
        <li><strong>Black Carbon / Wet Oil Fouling:</strong> Low-speed needle is too rich or wrong fuel oil ratio. Lean the low-speed screw in 1/8-turn increments.</li>
      </ul>

      <div class="pilot-callout warning">
        <span class="callout-icon">⚠️</span>
        <div class="callout-body">
          <strong>Never Use a 2V Lead-Acid Battery Directly:</strong> Standard glow plugs are rated for <strong>1.2V to 1.5V</strong>. Applying higher voltage without a regulated driver instantly snaps the platinum element before your starter even spins the prop.
        </div>
      </div>

      <h2 id="prop-sizing">2. Propeller Diameter vs Pitch: Speed vs Thrust</h2>
      <p>Think of propeller pitch like gears on a bicycle. Lower pitch (e.g., 12×4 or 11×5) acts like a low gear—massive vertical pull and slow, forgiving landing approaches for trainers and 3D planes.</p>
      <p>Higher pitch (e.g., 10×7 or 11×7) acts like a high gear—faster cruise speed for sleek scale airframes like the <a href="/product/sea-3" class="inline-blog-link">Seagull Pilatus PC-9</a>.</p>

      <table>
        <thead>
          <tr>
            <th>Engine Class</th>
            <th>Sport / Trainer Prop</th>
            <th>3D / High-Thrust Prop</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>.46 Nitro (<a href="/product/eng-1" class="inline-blog-link">O.S. .46 AX II</a>)</strong></td>
            <td>10.5×6 or 11×6</td>
            <td>12×4</td>
          </tr>
          <tr>
            <td><strong>.65 Nitro (<a href="/product/eng-2" class="inline-blog-link">O.S. MAX-65AX</a>)</strong></td>
            <td>12×6 or 13×6</td>
            <td>14×6</td>
          </tr>
          <tr>
            <td><strong>20cc Petrol (<a href="/product/eng-5" class="inline-blog-link">DLE 20cc</a>)</strong></td>
            <td>14×10 or 15×8</td>
            <td>16×6 or 17×6</td>
          </tr>
        </tbody>
      </table>

      <h2 id="pit-habits">3. Prop Balancing &amp; Field Safety Habits</h2>
      <p>Before bolting any new propeller onto your hub, check it on a magnetic balancer. Even a 0.5-gram blade imbalance at 14,000 RPM creates violent vibration that foams fuel inside your tank and loosens servo linkages.</p>
      <p>For complete pit readiness, pair your spare plugs and props with our <a href="/blog/rc-flight-line-pit-box-essentials" class="inline-blog-link">Flight Line Pit Box Checklist</a> and follow <a href="https://www.dgca.gov.in/" target="_blank" rel="noopener noreferrer" class="inline-blog-link">DGCA India</a> safety clearance guidelines at every flying field.</p>

      <h2 id="aeo-faq">4. Frequently Asked Questions (Glow Plugs &amp; Props)</h2>
      <div class="aeo-faq-block">
        <div class="aeo-faq-item">
          <h4>Q: Why does my glow plug coil burn out after only 2 flights?</h4>
          <p><strong>A:</strong> Burnouts happen when the high-speed needle is too lean, the glow driver voltage exceeds 1.5V, or a non-genuine plug with weak alloy is used.</p>
        </div>
        <div class="aeo-faq-item">
          <h4>Q: Which engines use the O.S. Glow Plug No. 8?</h4>
          <p><strong>A:</strong> Almost all 2-stroke nitro glow engines from .15 to .91 displacement—including the O.S. Max .46 AX II and .65AX—use the standard O.S. No. 8 plug.</p>
        </div>
      </div>
    `
  },
  {
    id: 'blog-13',
    slug: 'realflight-evolution-rc-plane-simulator-india-guide',
    title: 'RealFlight Evolution & RC Flight Simulator Guide India: Zero-Crash Maiden Training',
    excerpt: 'Learn how RealFlight Evolution with the InterLink DX controller saves new RC pilots in India thousands in crash repairs before flying Seagull trainers or 3D planes.',
    date: 'Jan 01, 2027',
    publishedAt: '2027-01-01T09:00:00Z',
    author: 'Rohan Deshmukh (Chief Flight Instructor)',
    authorRole: 'Scale Aerobatics & Simulator Coach',
    category: 'SIMULATOR TRAINING',
    readTime: '6 min read',
    image: '/images/products/sea-2-1.jpg',
    tags: ['RC Flight Simulator', 'RealFlight Evolution', 'InterLink DX', 'RC Plane Simulator India'],
    relatedCategory: 'accessories',
    relatedProductId: 'acc-12',
    keyTakeaways: [
      '10 hours on RealFlight Evolution builds reversed-orientation muscle memory when flying an RC plane toward yourself.',
      'The InterLink DX USB controller replicates real Mode 2 transmitter gimbals, throttle ratchet, and 3-position flight mode switches.',
      'You can test crosswind landings, dead-stick nitro flameouts, and high-alpha 3D hovers without risking a ₹20,000+ airframe.'
    ],
    contentHtml: `
      <p>Every seasoned Indian aeromodeller remembers their first maiden flight—heart racing, fingers shaking on the sticks, and the sudden panic when the aircraft turns back toward the runway and left becomes right. Today, smart pilots eliminate that ₹15,000–₹30,000 learning tax by logging 10 hours on an <strong>RC flight simulator</strong> before ever fueling a real glow or petrol engine.</p>

      <h2>1. Why RealFlight Evolution + InterLink DX Is the Gold Standard</h2>
      <p>Unlike mobile phone apps or keyboard games, <a href="/product/acc-12" class="inline-blog-link">RealFlight Evolution with InterLink DX USB Controller</a> models true aerodynamic stall angles, P-factor torque, crosswind shear, and realistic ground-effect flare on landing.</p>
      <ul>
        <li><strong>True Stick Tension:</strong> The InterLink DX uses full-size transmitter gimbals so your thumbs learn exact Mode 2 throw control.</li>
        <li><strong>Dead-Stick &amp; Crosswind Drills:</strong> Practice cutting throttle at 50 feet and gliding a trainer safely onto the runway centerline.</li>
        <li><strong>Instant Reset Button:</strong> Crash 50 times in an evening at zero cost, then fly your <a href="/aeromodels" class="inline-blog-link">Seagull Boomerang V3 or Arising Star</a> with calm confidence.</li>
      </ul>

      <h2>2. Free Browser Practice vs Full PC Simulation</h2>
      <p>Want to test basic pitch, roll, and runway orientation right now? Try our free browser-based <a href="/flight-simulator" class="inline-blog-link">SKYNODES UAV Flight Simulator Experience</a>, and step up to <a href="/product/acc-12" class="inline-blog-link">RealFlight Evolution</a> when you are ready for full physics training.</p>
    `
  },
  {
    id: 'blog-14',
    slug: 'dle-20cc-vs-65cc-petrol-rc-engine-price-india',
    title: 'DLE 20cc vs 65cc Petrol RC Engine Price, Fuel Mix (30:1) & Setup Guide India',
    excerpt: 'Compare DLE 20cc and DLE 65cc CDI gasoline RC engine prices in India, 30:1 petrol oil mix, Tygon tubing requirements, and ideal propeller sizing.',
    date: 'Jan 01, 2027',
    publishedAt: '2027-01-01T09:15:00Z',
    author: 'Kartik Sharma (Lead Engine & Propulsion Specialist)',
    authorRole: 'Master Engine Builder & FAI Pylon Specialist',
    category: 'ENGINE TUNING',
    readTime: '7 min read',
    image: '/images/products/eng-2-1.jpg',
    tags: ['DLE 20cc', 'DLE 65cc', 'Petrol RC Engine India', '30:1 Fuel Mix'],
    relatedCategory: 'engine',
    relatedProductId: 'eng-5',
    keyTakeaways: [
      'DLE CDI petrol engines cut per-flight fuel cost by over 70% compared to imported nitromethane glow fuel.',
      'Use 25:1 petrol + synthetic 2T oil for the first 1–2 litres of break-in, then switch to 30:1 for normal flying.',
      'Always plumb petrol tanks with genuine yellow DU-BRO Tygon tubing—silicone nitro tubing swells and fails in gasoline.'
    ],
    contentHtml: `
      <p>Moving from nitro glow engines to <strong>CDI petrol (gasoline) RC engines</strong> is the single biggest upgrade for giant-scale sport flyers and fixed-wing UAV teams in India. Instead of hunting for expensive 15% nitro fuel, you run standard pump petrol mixed with synthetic 2T oil.</p>

      <h2>1. DLE 20cc vs DLE 65cc: Which Fits Your Airframe?</h2>
      <p>See our full <a href="/compare/dle-20cc-vs-65cc" class="inline-blog-link">DLE 20cc vs 65cc technical comparison table</a> or check live INR pricing on our <a href="/engines" class="inline-blog-link">RC Engines India Hub</a>:</p>
      <ul>
        <li><strong><a href="/product/eng-5" class="inline-blog-link">DLE 20cc Gas Engine</a>:</strong> Ideal for 1.6m–1.8m sport aircraft and long-endurance mapping UAVs. Turns a 15×6 to 17×6 prop with 5.5–6.4 kg static thrust.</li>
        <li><strong><a href="/product/eng-4" class="inline-blog-link">DLE 65cc Gas Engine</a>:</strong> Built for 85–95 inch 3D aerobatics like the <a href="/product/sea-1" class="inline-blog-link">Seagull Champion Decathlon 122"</a>, swinging 23×10 to 24×10 props at 8.5 HP.</li>
      </ul>

      <h2>2. Mandatory Petrol Setup Rules (Avoid Dead-Sticks)</h2>
      <p>Never reuse silicone glow-fuel tubing in a petrol tank. Use genuine <a href="/product/acc-11" class="inline-blog-link">DU-BRO Tygon Gas Tubing</a>, measure your 2T oil accurately with our free <a href="/tools/fuel-mix-calculator" class="inline-blog-link">30:1 Petrol Mix Calculator</a>, and verify your prop with the <a href="/tools/propeller-engine-calculator" class="inline-blog-link">Propeller &amp; Thrust Calculator</a>.</p>
    `
  },
  {
    id: 'blog-15',
    slug: 'balsa-wood-vs-depron-vs-basswood-rc-planes-india',
    title: 'Balsa Wood vs Depron Foam vs Basswood for SAE Aero & RC Planes in India',
    excerpt: 'Engineering comparison of AAA Contest Balsa Wood, Depron foam, and Basswood for Indian SAE Aero Design teams, laser cutting, and scale RC builders.',
    date: 'Jan 01, 2027',
    publishedAt: '2027-01-01T09:30:00Z',
    author: 'Ananya Kulkarni (Composite & Balsa Airframe Engineer)',
    authorRole: 'SAE Aero Structural Advisor',
    category: 'BALSA ENGINEERING',
    readTime: '6 min read',
    image: '/images/products/balsa-sheet-1.jpg',
    tags: ['Balsa Wood India', 'Balsa vs Basswood', 'Depron Sheet', 'SAE Aero Design'],
    relatedCategory: 'balsa-wood',
    relatedProductId: 'bal-1',
    keyTakeaways: [
      'AAA Contest Balsa (6–12 lb/cu.ft) gives the highest stiffness-to-weight ratio for ribbed wings and nitro/petrol fuselages.',
      'Depron foam is lightweight for indoor electric park flyers, but melts on glow/petrol fuel and flexes under high G-loads.',
      'Use our free Balsa Sheet Estimator to calculate 100×1000mm sheet count and order calibrated 2mm–15mm sheets with 5-sheet MOQ.'
    ],
    contentHtml: `
      <p>Every university <strong>SAE Aero Design India</strong> team and scratch-builder faces the same structural question before cutting ribs: should we build with <strong>AAA Contest Balsa Wood</strong>, <strong>Depron foam</strong>, or <strong>Basswood</strong>?</p>

      <h2>1. Structural Comparison for Indian Builders</h2>
      <p>On our <a href="/compare/balsa-vs-depron-vs-basswood" class="inline-blog-link">Balsa vs Depron vs Basswood Comparison Page</a>, the mechanical trade-offs are clear:</p>
      <ul>
        <li><strong>AAA Contest Balsa (2mm–15mm):</strong> Weighs just 96–192 kg/m³, cuts cleanly on CO2 laser cutters, handles glow/petrol vibration when covered in Oracover, and delivers high bending stiffness per gram.</li>
        <li><strong>Depron Foam:</strong> Great for quick indoor/park slow-flyers, but cannot withstand nitro/petrol exhaust or high-payload SAE wing loads.</li>
        <li><strong>Basswood:</strong> Roughly 3× heavier than balsa—reserve it strictly for main wing spar caps, landing gear blocks, and motor mounts.</li>
      </ul>

      <h2>2. Ordering Calibrated Sheets Without Transit Warping</h2>
      <p>Estimate your build count instantly using our <a href="/tools/balsa-sheet-estimator" class="inline-blog-link">Balsa Sheet &amp; Weight Estimator</a>, explore all calibrated thicknesses on our <a href="/balsa-wood" class="inline-blog-link">AAA Balsa Wood Hub (2mm–15mm)</a>, or review institutional GST billing on our <a href="/use-cases/sae-aero-design-india" class="inline-blog-link">SAE Aero Design India Supply</a> page.</p>
    `
  }
];

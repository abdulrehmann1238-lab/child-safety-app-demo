const fs = require("fs");
const path = require("path");

const pages = {
  "about": {
    title: "Our Vision for Children's Safety",
    subtitle: "How Trust Buddy is rewriting child security guidelines to focus on reassurance, connection, and emotional health.",
    category: "About Platform",
    iconName: "Shield",
    content: `
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div className="space-y-6">
          <h3 className="text-xl font-display font-semibold text-sage-dark">Safety Without Surveillance</h3>
          <p className="text-xs text-sage-dark/70 leading-relaxed font-medium">
            Most child safety systems feel like trackers. They breed distrust, induce anxiety, and make children feel constantly watched.
          </p>
          <p className="text-xs text-sage-dark/70 leading-relaxed font-medium">
            Trust Buddy was designed differently. We believe security should empower connection. By giving children simple, emoji-driven tools and clean boundaries, we help them communicate with their families on their own terms.
          </p>
          <div className="p-4 bg-sage-light/35 border border-sage-light/40 rounded-2xl">
            <span className="block text-2xs uppercase tracking-widest font-bold text-sage mb-1">Our Core Rule</span>
            <span className="block text-xs text-sage-dark/80 italic font-medium">"Give parents real peace of mind while making kids feel supported, not supervised."</span>
          </div>
        </div>
        <div className="bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs space-y-4">
          <h4 className="font-display font-bold text-sm text-sage-dark">Product History Timeline</h4>
          <div className="space-y-4 text-xs font-sans">
            <div className="flex gap-3">
              <span className="text-sage font-bold">2024</span>
              <div>
                <p className="font-semibold text-sage-dark">Concept Conception</p>
                <p className="text-3xs text-sage-dark/60">Designed initial safety interface prototypes inspired by Calm and Apple Health.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-sage font-bold">2025</span>
              <div>
                <p className="font-semibold text-sage-dark">FTC Audit & COPPA Certification</p>
                <p className="text-3xs text-sage-dark/60">Audited PII encryption keys and verified children age-onboarding security protocols.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-sage font-bold">2026</span>
              <div>
                <p className="font-semibold text-sage-dark">Launch V1 Demo</p>
                <p className="text-3xs text-sage-dark/60">Began rolling out family workspaces to private cohorts globally.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  },
  "features": {
    title: "Ecosystem Security Features",
    subtitle: "Explore the modern technologies keeping children safe, from geofence triggers to localized AES-256 chat streaming.",
    category: "Features",
    iconName: "Sparkles",
    content: `
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: "Safe Boundary Geofencing", desc: "Allows parents to draw active radii on Leaflet maps. Get automated notifications when paths change.", icon: "MapPin", bg: "bg-sky-light/50", color: "text-sky" },
          { title: "Help Me Explain Wizard", desc: "Interactive prompt helper converting uncomfortable feelings into clear status messages.", icon: "Compass", bg: "bg-coral-light/50", color: "text-coral" },
          { title: "End-to-End Encryption", desc: "Secure WebSocket channels. Nobody, not even Trust Buddy engineers, can read your family chats.", icon: "Lock", bg: "bg-sage-light", color: "text-sage" },
          { title: "Biometric SOS Override", desc: "Canceling an emergency countdown requires Face ID checkmarks to prevent unauthorized deactivations.", icon: "UserCheck", bg: "bg-teal-light", color: "text-teal" },
          { title: "Automatic Timelines", desc: "Keeps a clear log of location updates and responder contacts for 7 days before total system wipe.", icon: "Clock", bg: "bg-cream-dark", color: "text-sage-dark" },
          { title: "Zero Ads Tracking", desc: "No cookies or telemetry trackers installed on child profiles. Fully COPPA compliant.", icon: "Shield", bg: "bg-emerald-50", color: "text-emerald-600" }
        ].map((item, idx) => (
          <div key={idx} className="bg-white border border-sage-light/20 p-5 rounded-2xl shadow-2xs space-y-3">
            <div className={\`w-10 h-10 rounded-xl flex items-center justify-center \${item.bg} \${item.color}\`}>
              <span className="text-sm">✓</span>
            </div>
            <h4 className="font-display font-bold text-xs text-sage-dark">{item.title}</h4>
            <p className="text-3xs text-sage-dark/60 leading-relaxed font-medium">{item.desc}</p>
          </div>
        ))}
      </div>
    `
  },
  "child-journey": {
    title: "A Child's Day: Walking Safely",
    subtitle: "See how Trust Buddy guides a child (e.g. Leo) from school dismissal to safe arrival at home without inducing anxiety.",
    category: "Child Journey",
    iconName: "Compass",
    content: `
      <div className="max-w-xl mx-auto space-y-6">
        <div className="bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs space-y-4">
          <h3 className="font-display font-bold text-sm text-sage-dark">Leo's Journey Timeline</h3>
          
          <div className="space-y-6 text-xs font-sans relative pl-6 border-l border-sage-light/40">
            <div className="relative">
              <span className="absolute -left-[30px] top-0.5 w-4.5 h-4.5 rounded-full bg-sage flex items-center justify-center text-[10px] text-white">1</span>
              <div>
                <p className="font-semibold text-sage-dark">3:30 PM — School Check-in</p>
                <p className="text-3xs text-sage-dark/65 mt-0.5">School ends. Leo taps "Check In" from his app shortcut. Mom receives confirmation instantly.</p>
              </div>
            </div>
            <div className="relative">
              <span className="absolute -left-[30px] top-0.5 w-4.5 h-4.5 rounded-full bg-sky flex items-center justify-center text-[10px] text-white">2</span>
              <div>
                <p className="font-semibold text-sage-dark">3:42 PM — Path Tracking Geofence</p>
                <p className="text-3xs text-sage-dark/65 mt-0.5">Leo walks home. The app updates his location locally in the background. Route coordinates stay verified.</p>
              </div>
            </div>
            <div className="relative">
              <span className="absolute -left-[30px] top-0.5 w-4.5 h-4.5 rounded-full bg-coral flex items-center justify-center text-[10px] text-white">3</span>
              <div>
                <p className="font-semibold text-sage-dark">3:52 PM — Central Park Crossing</p>
                <p className="text-3xs text-sage-dark/65 mt-0.5">Leo enters the park. A minor path diversion checks out okay. Leo uses "Help Me Explain" to notify Mom of a small delay.</p>
              </div>
            </div>
            <div className="relative">
              <span className="absolute -left-[30px] top-0.5 w-4.5 h-4.5 rounded-full bg-emerald-600 flex items-center justify-center text-[10px] text-white">4</span>
              <div>
                <p className="font-semibold text-sage-dark">4:05 PM — Safe Zone Arrival</p>
                <p className="text-3xs text-sage-dark/65 mt-0.5">Leo arrives home. Trust Buddy deactivates active GPS tracking and locks down into standby power mode.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `
  },
  "parent-journey": {
    title: "A Parent's Peace of Mind",
    subtitle: "Follow Sarah's monitoring flow, showing how notifications arrive clearly without triggering unnecessary panic.",
    category: "Parent Journey",
    iconName: "Shield",
    content: `
      <div className="max-w-xl mx-auto space-y-6">
        <div className="bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs space-y-4">
          <h3 className="font-display font-bold text-sm text-sage-dark">Sarah's Notification Stream</h3>
          
          <div className="space-y-3 font-sans">
            <div className="p-3 bg-sage-light/30 border border-sage-light/40 rounded-xl flex items-center justify-between">
              <div>
                <span className="text-3xs text-sage font-bold uppercase tracking-wider">3:30 PM — Check-in Received</span>
                <p className="text-xs text-sage-dark font-medium mt-0.5">👦 Leo checked in at "Oakridge Elementary school gates"</p>
              </div>
              <span className="text-[10px] text-sage-dark/50 font-bold">1s ago</span>
            </div>
            
            <div className="p-3 bg-sky-light/30 border border-sky-light/40 rounded-xl flex items-center justify-between">
              <div>
                <span className="text-3xs text-sky font-bold uppercase tracking-wider">3:42 PM — Path Progress Update</span>
                <p className="text-xs text-sage-dark font-medium mt-0.5">📍 Leo verified walking on "Sage street route"</p>
              </div>
              <span className="text-[10px] text-sage-dark/50 font-bold">12m ago</span>
            </div>
            
            <div className="p-3 bg-coral-light/20 border border-coral/20 rounded-xl flex items-center justify-between animate-pulse">
              <div>
                <span className="text-3xs text-coral font-bold uppercase tracking-wider">3:52 PM — Help Me Explain Msg</span>
                <p className="text-xs text-sage-dark font-medium mt-0.5">🤝 Msg: "Hi Mom, feeling uncomfortable at park. My ride is delayed."</p>
              </div>
              <span className="text-[10px] text-coral font-bold">New</span>
            </div>
          </div>
          <div className="text-center pt-2">
            <Link href="/admin" className="px-5 py-2.5 bg-sage hover:bg-sage-dark text-white rounded-xl text-xs font-semibold shadow-xs">
              Go to Parent Dashboard
            </Link>
          </div>
        </div>
      </div>
    `
  },
  "trusted-adult-journey": {
    title: "The Role of the Trusted Adult",
    subtitle: "How Uncle Dave steps in during high-priority alerts to act as an immediate responder and backup guide.",
    category: "Trusted Adult Journey",
    iconName: "Users",
    content: `
      <div className="max-w-xl mx-auto space-y-6">
        <div className="bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs space-y-4">
          <h3 className="font-display font-bold text-sm text-sage-dark">Backup Responder Playbook</h3>
          <p className="text-xs text-sage-dark/70 leading-relaxed font-medium">
            When parents are in meetings or lack network signals, Trust Buddy automatically bubbles up priority SMS triggers to the Secondary Safety Circle.
          </p>
          
          <div className="border border-cream-dark rounded-xl p-4 divide-y divide-cream-dark text-xs font-sans">
            <div className="py-2.5 flex justify-between items-center">
              <span>Receive alert message bypass (SMS/Ring)</span>
              <span className="text-sage font-bold">Active</span>
            </div>
            <div className="py-2.5 flex justify-between items-center">
              <span>View live route coordinates shared by child</span>
              <span className="text-sage font-bold">Ready</span>
            </div>
            <div className="py-2.5 flex justify-between items-center">
              <span>Establish instant phone-bridge callback line</span>
              <span className="text-sage font-bold">Synced</span>
            </div>
          </div>
        </div>
      </div>
    `
  },
  "messaging-demo": {
    title: "Safety Messenger Prototype",
    subtitle: "Try our end-to-end encrypted messaging stream. Switch views between child, parent, and trusted adult.",
    category: "Messaging Demo",
    iconName: "MessageSquare",
    content: `
      <div className="max-w-md mx-auto h-[600px] flex flex-col justify-stretch">
        <ChatDemo />
      </div>
    `
  },
  "emergency-alert-demo": {
    title: "Emergency Alert Flow Simulator",
    subtitle: "Simulate a cinematic SOS trigger, showing alerts propagating, location locks, and emergency responder timelines.",
    category: "Emergency Flow",
    iconName: "ShieldAlert",
    content: `
      <div className="max-w-sm mx-auto bg-slate-900 rounded-[50px] p-3 shadow-2xl border-4 border-slate-700/80 h-[650px] overflow-hidden">
        <div className="w-full h-full bg-cream rounded-[40px] overflow-hidden flex flex-col justify-between p-6 pt-8 relative">
          <div className="text-center space-y-4 pt-10">
            <div className="w-16 h-16 bg-coral/10 rounded-full mx-auto flex items-center justify-center text-coral animate-ping">
              <span className="text-xl">🚨</span>
            </div>
            <h3 className="text-lg font-display font-bold text-coral">EMERGENCY SOS SENDING</h3>
            <p className="text-2xs text-sage-dark/70 px-4 leading-relaxed font-medium">
              We notified Mother Sarah and Uncle Dave. GPS path is locked.
            </p>
          </div>
          
          <div className="bg-white border border-coral-light p-4 rounded-xl space-y-2.5 text-xs text-left shadow-xs">
            <p className="text-4xs uppercase tracking-wider font-bold text-coral">Active Timeline Updates</p>
            <div className="space-y-1.5 font-sans">
              <p className="text-sage font-semibold flex items-center gap-1">✓ Coordinates Shared (37.774°N)</p>
              <p className="text-sage font-semibold flex items-center gap-1">✓ Primary SMS Sent (Mom Sarah)</p>
              <p className="text-amber-500 font-semibold flex items-center gap-1 animate-pulse">⏰ Calling Backing Circle...</p>
            </div>
          </div>
          
          <Link href="/" className="w-full py-2.5 text-center bg-white hover:bg-coral-light/20 text-coral border border-coral/30 rounded-xl text-xs font-semibold cursor-pointer transition-all">
            Back to Safe Zone
          </Link>
        </div>
      </div>
    `
  },
  "location-sharing-demo": {
    title: "Interactive Live GPS Map",
    subtitle: "Test our geofence mapping. Press walking routes and observe coordinate locking indicators.",
    category: "GPS Location sharing",
    iconName: "MapPin",
    content: `
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 h-[450px]">
          <InteractiveMap childMoving={true} alertActive={false} geofenceRadius={250} />
        </div>
        <div className="bg-white border border-sage-light/20 p-5 rounded-2xl shadow-xs space-y-4">
          <h3 className="font-display font-bold text-sm text-sage-dark">Simulated Paths</h3>
          <p className="text-xs text-sage-dark/70 leading-relaxed font-medium">
            Children's phones track paths relative to defined 'Safe Zones'. If coordinates drift outside boundary limits, SMS prompts alert parent monitors within 2 seconds.
          </p>
          <div className="bg-cream p-3 rounded-xl space-y-2 text-2xs font-sans text-sage-dark">
            <div className="flex justify-between font-semibold">
              <span>GPS System status</span>
              <span className="text-sage">Online</span>
            </div>
            <div className="flex justify-between font-semibold">
              <span>Active Boundary</span>
              <span>250 meters</span>
            </div>
            <div className="flex justify-between font-semibold">
              <span>Leaflet Tile server</span>
              <span>Synced</span>
            </div>
          </div>
        </div>
      </div>
    `
  },
  "safety-prompts-demo": {
    title: "Safety Prompt Shortcuts",
    subtitle: "Custom action sheets displayed inside the child chat console for quick status transmissions.",
    category: "Safety Prompts",
    iconName: "Sparkles",
    content: `
      <div className="max-w-xl mx-auto space-y-6">
        <div className="bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs space-y-4">
          <h3 className="font-display font-bold text-sm text-sage-dark">Active Child Buttons</h3>
          <p className="text-xs text-sage-dark/70 font-medium leading-relaxed">
            By avoiding typing during uncomfortable moments, kids simply tap predefined anchors to send structured replies.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {[
              { title: "🌳 Checked In at School", desc: "Checked in safely at: Oakridge school gates" },
              { title: "📍 Send My GPS Coords", desc: "Coordinates shared via AES-256 chat" },
              { title: "🤝 Help Me Explain", desc: "Open emoji wizard guided helper sheet" },
              { title: "🚨 Hold SOS (3s)", desc: "Triggers priority alert ring for Sarah & Dave" }
            ].map((prompt, idx) => (
              <button key={idx} className="p-3 bg-cream hover:bg-sage-light/25 border border-sage-light/30 rounded-xl text-left transition-all hover:scale-102 cursor-pointer">
                <span className="font-bold text-xs text-sage-dark block">{prompt.title}</span>
                <span className="text-3xs text-sage-dark/50 block font-semibold mt-0.5">{prompt.desc}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    `
  },
  "help-me-explain-demo": {
    title: "Help Me Explain Wizard",
    subtitle: "Interact with our guided emoji question tool. Help children translate uncomfortable feelings into calm messages.",
    category: "Explain Tool",
    iconName: "Compass",
    content: `
      <div className="max-w-md mx-auto">
        <ExplainTool onComplete={() => {}} onClose={() => {}} />
      </div>
    `
  },
  "emergency-timeline-demo": {
    title: "Emergency Timeline Audit Logs",
    subtitle: "Review high-priority security logs created during alert triggers, syncing coordinates and parent callbacks.",
    category: "Timeline logs",
    iconName: "Clock",
    content: `
      <div className="max-w-xl mx-auto space-y-6">
        <div className="bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs space-y-4">
          <h3 className="font-display font-bold text-sm text-sage-dark">Verifiable Incident Log</h3>
          
          <div className="space-y-4 text-xs font-sans">
            <div className="flex justify-between items-center py-2 border-b border-cream-dark">
              <div>
                <p className="font-semibold text-coral">[SOS alert triggered]</p>
                <p className="text-3xs text-sage-dark/50">Leo pressed emergency button via phone</p>
              </div>
              <span className="text-[10px] text-sage-dark/50 font-bold">15:52:01</span>
            </div>
            
            <div className="flex justify-between items-center py-2 border-b border-cream-dark">
              <div>
                <p className="font-semibold text-sage-dark">Parent notified (SMS Gateway response code 200)</p>
                <p className="text-3xs text-sage-dark/50">Message dispatched to Sarah Jenkins</p>
              </div>
              <span className="text-[10px] text-sage-dark/50 font-bold">15:52:03</span>
            </div>
            
            <div className="flex justify-between items-center py-2 border-b border-cream-dark">
              <div>
                <p className="font-semibold text-sage-dark">Secondary Circle backup alert bubble</p>
                <p className="text-3xs text-sage-dark/50">SMS dispatched to Uncle Dave</p>
              </div>
              <span className="text-[10px] text-sage-dark/50 font-bold">15:52:15</span>
            </div>
          </div>
        </div>
      </div>
    `
  },
  "educational-resources": {
    title: "Safety Guides & Parent Resources",
    subtitle: "Browse articles from child psychologists and safety coordinators on teaching digital boundaries and building trust.",
    category: "Parent Guides",
    iconName: "BookOpen",
    content: `
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: "Building Trust, Not Surveillance", author: "Dr. Amanda Vance", readTime: "5 min read", desc: "Understanding the psychological impact of children tracking systems on relationship dynamics." },
          { title: "Teaching Safety Boundaries", author: "Chief Daniel Craig", readTime: "7 min read", desc: "Actionable routines to practice walking paths safely and using safety tools in crisis situations." },
          { title: "Conversations on Consent", author: "Clara Templeton, LMSW", readTime: "4 min read", desc: "Helping kids set personal boundaries online and offline with confidence and safety." }
        ].map((article, idx) => (
          <div key={idx} className="bg-white border border-sage-light/20 p-5 rounded-2xl shadow-2xs space-y-4">
            <span className="text-[10px] font-bold text-sage bg-sage-light px-2.5 py-0.5 rounded-full uppercase">{article.readTime}</span>
            <div className="space-y-1">
              <h4 className="font-display font-bold text-sm text-sage-dark leading-snug">{article.title}</h4>
              <span className="block text-3xs text-sage font-semibold">By {article.author}</span>
            </div>
            <p className="text-3xs text-sage-dark/60 leading-relaxed font-medium">{article.desc}</p>
          </div>
        ))}
      </div>
    `
  },
  "kids-resources": {
    title: "Kids Safety Corner",
    subtitle: "Fun illustrations, friendly tips, and interactive games showing kids how to check-in and stay safe.",
    category: "Kids Resources",
    iconName: "Smile",
    content: `
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: "Meet Buddy!", emoji: "🐶", desc: "Buddy the safety pup is here to show you how to tap check-in when school ends." },
          { title: "Interactive Path Game", emoji: "🌳", desc: "Play our walking path simulator game. Earn badges for checking in safely." },
          { title: "The Power of Emojis", emoji: "🤝", desc: "Learn how to use quick emoji prompts to build reassurance messages for parents." }
        ].map((item, idx) => (
          <div key={idx} className="bg-white border border-sage-light/20 p-6 rounded-2xl shadow-2xs text-center space-y-4 cursor-pointer hover:scale-102 transition-all">
            <span className="text-4xl block">{item.emoji}</span>
            <h4 className="font-display font-bold text-sm text-sage-dark">{item.title}</h4>
            <p className="text-3xs text-sage-dark/65 font-semibold leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    `
  },
  "subscription-plans": {
    title: "Simple, Heartfelt Pricing Plans",
    subtitle: "Protect your family circle with our transparent subscription tiers. No contracts, cancel anytime.",
    category: "Subscription Plans",
    iconName: "CreditCard",
    content: `
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
        <div className="bg-white p-6 rounded-3xl border border-sage-light/30 shadow-xs flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <span className="text-[10px] font-bold text-sage bg-sage-light px-2.5 py-0.5 rounded-full uppercase">Basic Buddy</span>
            <div className="flex items-baseline">
              <span className="text-3xl font-bold font-display text-sage-dark">$7.99</span>
              <span className="text-xs text-sage-dark/60 font-semibold ml-1">/ mo</span>
            </div>
            <ul className="space-y-2 text-xs text-sage-dark/80 font-medium">
              <li>✓ Up to 2 guardians in circle</li>
              <li>✓ Real-time Geofence monitoring</li>
              <li>✓ End-to-end chat security</li>
              <li>✓ Basic Help Me Explain wizard</li>
            </ul>
          </div>
          <button className="w-full py-2.5 rounded-xl bg-sage-light/50 text-sage font-semibold text-xs cursor-pointer">
            Select Plan
          </button>
        </div>

        <div className="bg-white p-6 rounded-3xl border-2 border-sage shadow-md flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <span className="text-[10px] font-bold text-sky bg-sky-light px-2.5 py-0.5 rounded-full uppercase">Premium Guard</span>
            <div className="flex items-baseline">
              <span className="text-3xl font-bold font-display text-sage-dark">$12.99</span>
              <span className="text-xs text-sage-dark/60 font-semibold ml-1">/ mo</span>
            </div>
            <ul className="space-y-2 text-xs text-sage-dark/85 font-semibold">
              <li>✓ Unlimited guardian circles</li>
              <li>✓ Advanced geofencing boundaries</li>
              <li>✓ Biometrics Face ID lock</li>
              <li>✓ Detailed SOS timelines & logs</li>
            </ul>
          </div>
          <button className="w-full py-2.5 rounded-xl bg-sage text-white font-semibold text-xs cursor-pointer shadow-sm">
            Select Premium
          </button>
        </div>
      </div>
    `
  },
  "parental-controls": {
    title: "Parental Security Calibration",
    subtitle: "Customise your child's geofences, notification thresholds, and security locks dynamically.",
    category: "Parental Controls",
    iconName: "Settings2",
    content: `
      <div className="max-w-xl mx-auto space-y-6">
        <div className="bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs space-y-4">
          <h3 className="font-display font-bold text-sm text-sage-dark">Security Locks Calibration</h3>
          
          <div className="space-y-4 text-xs font-sans">
            <div className="flex justify-between items-center py-2 border-b border-cream-dark">
              <div>
                <p className="font-semibold text-sage-dark">Geofence Out-of-bounds Alert</p>
                <p className="text-3xs text-sage-dark/50">Triggers SMS if child exits route path by &gt; 250m</p>
              </div>
              <input type="checkbox" defaultChecked className="accent-sage" />
            </div>
            
            <div className="flex justify-between items-center py-2 border-b border-cream-dark">
              <div>
                <p className="font-semibold text-sage-dark">Voice-memo Recording</p>
                <p className="text-3xs text-sage-dark/50">Automatically buffer local microphone audio on SOS trigger</p>
              </div>
              <input type="checkbox" defaultChecked className="accent-sage" />
            </div>

            <div className="flex justify-between items-center py-2">
              <div>
                <p className="font-semibold text-sage-dark">Auto-checkins Timer</p>
                <p className="text-3xs text-sage-dark/50">Check school arrival every morning between 8:15 - 8:45 AM</p>
              </div>
              <input type="checkbox" defaultChecked className="accent-sage" />
            </div>
          </div>
        </div>
      </div>
    `
  },
  "testimonials": {
    title: "Stories from Reassured Parents",
    subtitle: "Read feedback from families who rely on Trust Buddy to cultivate confidence and security.",
    category: "Testimonials",
    iconName: "Users",
    content: `
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {[
          { text: "Trust Buddy completely changed our afternoons. Leo feels grown-up checking in, and we get verified path updates without constantly checking coordinates.", author: "Sarah Jenkins", role: "Mother of Leo, 10" },
          { text: "The Explain tool helped Arthur write a quick message when school gates were locked. No panic, just a clear, reassuring text message.", author: "David Vance", role: "Father of Arthur, 8" }
        ].map((item, idx) => (
          <div key={idx} className="bg-white border border-sage-light/20 p-6 rounded-2xl shadow-2xs space-y-4">
            <p className="text-xs text-sage-dark/75 italic leading-relaxed font-semibold">"{item.text}"</p>
            <div>
              <span className="block font-bold text-xs text-sage-dark">{item.author}</span>
              <span className="block text-3xs text-sage-dark/50">{item.role}</span>
            </div>
          </div>
        ))}
      </div>
    `
  },
  "success-stories": {
    title: "Family Success Chronicles",
    subtitle: "Real stories where Trust Buddy safety timelines, geofences, and chats successfully resolved childhood path delays.",
    category: "Success Stories",
    iconName: "Shield",
    content: `
      <div className="max-w-2xl mx-auto space-y-6">
        {[
          { title: "Resolving a Delayed School Bus Incident", date: "April 2026", desc: "When Leo's school bus had a flat tire, he tapped 'Help Me Explain' from the bus seat. Within 5 seconds, Sarah knew the bus location, the delay explanation, and was able to coordinate pick-up instantly without Leo panicking." },
          { title: "Verifying Safe Paths in the Rain", date: "May 2026", desc: "During heavy rain, Arthur took a slightly different paved route home to avoid mud. The geofence boundary adjusted safely using our dynamic routes tracking, updating the parent console cleanly without false emergency triggers." }
        ].map((story, idx) => (
          <div key={idx} className="bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs space-y-3">
            <span className="text-[10px] font-bold text-sage bg-sage-light px-2.5 py-0.5 rounded-full uppercase">{story.date}</span>
            <h4 className="font-display font-bold text-sm text-sage-dark">{story.title}</h4>
            <p className="text-xs text-sage-dark/70 leading-relaxed font-medium">{story.desc}</p>
          </div>
        ))}
      </div>
    `
  },
  "faq": {
    title: "Frequently Asked Questions",
    subtitle: "Answers to questions regarding location tracking privacy, geofence setup, and COPPA consent.",
    category: "FAQ",
    iconName: "Compass",
    content: `
      <div className="max-w-2xl mx-auto space-y-4 font-sans">
        {[
          { q: "Do you store child location history forever?", a: "No. All GPS coordinates and check-in timeline histories are stored securely using AES keys, and are automatically purged from our production servers after 7 days." },
          { q: "How do you check for parental consent?", a: "We require verified parental consent during account setup by mailing an authorization PIN to the parent's email. Account activation is locked until this PIN is inputted." },
          { q: "Can we use the app without real GPS?", a: "Yes. In the sandbox/demo framework, you can simulate walking paths using open-source OpenStreetMap layers without sharing actual coordinates." }
        ].map((item, idx) => (
          <div key={idx} className="bg-white border border-sage-light/20 p-4 rounded-xl shadow-2xs space-y-2">
            <h4 className="font-display font-semibold text-xs text-sage-dark">{item.q}</h4>
            <p className="text-3xs text-sage-dark/65 font-semibold leading-relaxed">{item.a}</p>
          </div>
        ))}
      </div>
    `
  },
  "contact": {
    title: "Reach Out to Our Safety Advisors",
    subtitle: "Have questions about implementing Trust Buddy in your school district or family circle? Contact us.",
    category: "Contact Us",
    iconName: "Users",
    content: `
      <div className="max-w-md mx-auto bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs space-y-6">
        <h3 className="font-display font-bold text-sm text-sage-dark text-center">Send a Secure Signal</h3>
        
        <form className="space-y-4 text-xs font-sans" onSubmit={(e) => { e.preventDefault(); alert('Signal Sent Successfully!'); }}>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-sage-dark/60 uppercase">Full Name</label>
            <input type="text" placeholder="Sarah Jenkins" className="w-full px-3 py-2 bg-cream-dark/30 border border-sage-light/30 rounded-xl outline-hidden focus:border-sage text-sage-dark font-medium" required />
          </div>
          
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-sage-dark/60 uppercase">Email Address</label>
            <input type="email" placeholder="sarah.parent@example.com" className="w-full px-3 py-2 bg-cream-dark/30 border border-sage-light/30 rounded-xl outline-hidden focus:border-sage text-sage-dark font-medium" required />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-sage-dark/60 uppercase">Your Message</label>
            <textarea placeholder="Tell us how we can help your family..." rows={3} className="w-full px-3 py-2 bg-cream-dark/30 border border-sage-light/30 rounded-xl outline-hidden focus:border-sage text-sage-dark font-medium" required></textarea>
          </div>
          
          <button type="submit" className="w-full py-2.5 bg-sage hover:bg-sage-dark text-white font-semibold rounded-xl text-xs cursor-pointer shadow-xs transition-transform">
            Submit Message
          </button>
        </form>
      </div>
    `
  },
  "app-screens-showcase": {
    title: "Application Interface Showcase",
    subtitle: "See the high-fidelity UI layout for parents, child safety check-ins, and geofence maps.",
    category: "Screens Showcase",
    iconName: "Sparkles",
    content: `
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { name: "Safety Chat", emoji: "💬", desc: "Warm, large font chat streams with shortcuts" },
          { name: "Live Map", emoji: "🗺️", desc: "Safe boundary geofence indicators" },
          { name: "SOS countdown", emoji: "🚨", desc: "Cinematic alert response timeline" },
          { name: "Explain Wizard", emoji: "🤝", desc: "Guided emoji communication panel" }
        ].map((screen, idx) => (
          <div key={idx} className="bg-white border border-sage-light/20 p-4 rounded-2xl text-center space-y-2 shadow-2xs">
            <span className="text-3xl block">{screen.emoji}</span>
            <h4 className="font-semibold text-xs text-sage-dark">{screen.name}</h4>
            <p className="text-4xs text-sage-dark/60 font-semibold">{screen.desc}</p>
          </div>
        ))}
      </div>
    `
  },
  "download-app-section": {
    title: "Install Trust Buddy Today",
    subtitle: "Ready to calibrate your safety circle? Download the child application for iOS and Android.",
    category: "Download App",
    iconName: "Shield",
    content: `
      <div className="max-w-md mx-auto bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs text-center space-y-6">
        <h3 className="font-display font-bold text-sm text-sage-dark">Get Connected Instantly</h3>
        <p className="text-xs text-sage-dark/70 font-semibold leading-relaxed">
          Install on your child's phone to configure background safe paths, geofences, and check-in schedules.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button className="px-5 py-2.5 bg-black hover:bg-slate-900 text-white rounded-xl flex items-center justify-center space-x-2 cursor-pointer transition-transform">
            <span className="text-xs">Download on App Store</span>
          </button>
          <button className="px-5 py-2.5 bg-black hover:bg-slate-900 text-white rounded-xl flex items-center justify-center space-x-2 cursor-pointer transition-transform">
            <span className="text-xs">Get on Google Play</span>
          </button>
        </div>
      </div>
    `
  },
  "settings": {
    title: "Portal Configuration Settings",
    subtitle: "Calibrate safety triggers, Face ID locks, geofence radius guidelines, and workspace administrators.",
    category: "Settings",
    iconName: "Settings2",
    content: `
      <div className="max-w-xl mx-auto space-y-6">
        <div className="bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs space-y-6">
          <h3 className="font-display font-bold text-sm text-sage-dark">Preferences & Locks</h3>
          
          <div className="space-y-4 text-xs font-sans font-medium">
            <div className="flex justify-between items-center py-2 border-b border-cream-dark">
              <span>Enable Face ID for SOS deactivation</span>
              <input type="checkbox" defaultChecked className="accent-sage" />
            </div>
            
            <div className="flex justify-between items-center py-2 border-b border-cream-dark">
              <span>Send weekly security summaries via email</span>
              <input type="checkbox" defaultChecked className="accent-sage" />
            </div>

            <div className="flex justify-between items-center py-2 border-b border-cream-dark">
              <span>SMS Alert bypass (Override silent/DND mode)</span>
              <input type="checkbox" defaultChecked className="accent-sage" />
            </div>
          </div>
          <button onClick={() => alert('Settings Saved!')} className="w-full py-2.5 bg-sage hover:bg-sage-dark text-white rounded-xl font-semibold text-xs cursor-pointer shadow-xs">
            Save Preferences
          </button>
        </div>
      </div>
    `
  },
  "profile": {
    title: "Guardian Profile Details",
    subtitle: "Update your contact credentials, primary notifications email, and fallback phone numbers.",
    category: "Profile",
    iconName: "Users",
    content: `
      <div className="max-w-md mx-auto bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs space-y-6">
        <h3 className="font-display font-bold text-sm text-sage-dark text-center">Edit Credentials</h3>
        
        <form className="space-y-4 text-xs font-sans font-semibold" onSubmit={(e) => { e.preventDefault(); alert('Profile Saved!'); }}>
          <div className="space-y-1">
            <label className="text-[10px] uppercase text-sage-dark/60 block">Guardian Name</label>
            <input type="text" defaultValue="Sarah Jenkins" className="w-full px-3 py-2 bg-cream-dark/30 border border-sage-light/30 rounded-xl outline-hidden focus:border-sage text-sage-dark font-medium" />
          </div>
          
          <div className="space-y-1">
            <label className="text-[10px] uppercase text-sage-dark/60 block">Email Address</label>
            <input type="email" defaultValue="sarah.parent@example.com" className="w-full px-3 py-2 bg-cream-dark/30 border border-sage-light/30 rounded-xl outline-hidden focus:border-sage text-sage-dark font-medium" />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] uppercase text-sage-dark/60 block">Phone Number</label>
            <input type="tel" defaultValue="+1 (555) 019-2834" className="w-full px-3 py-2 bg-cream-dark/30 border border-sage-light/30 rounded-xl outline-hidden focus:border-sage text-sage-dark font-medium" />
          </div>

          <button type="submit" className="w-full py-2.5 bg-sage hover:bg-sage-dark text-white rounded-xl text-xs font-semibold cursor-pointer shadow-xs">
            Update Profile
          </button>
        </form>
      </div>
    `
  },
  "notification-center": {
    title: "Notification Control Center",
    subtitle: "Customize push alert patterns, emergency bypass pings, and daily check-in logs.",
    category: "Notification Center",
    iconName: "Clock",
    content: `
      <div className="max-w-xl mx-auto space-y-6">
        <div className="bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs space-y-6">
          <h3 className="font-display font-bold text-sm text-sage-dark">Notification Prefs</h3>
          
          <div className="space-y-3 text-xs font-sans font-medium">
            <div className="flex justify-between items-center py-2 border-b border-cream-dark">
              <div>
                <p className="font-semibold text-sage-dark">Instant SMS Pushes</p>
                <p className="text-3xs text-sage-dark/50">Dispatched during check-ins and boundary exit events</p>
              </div>
              <input type="checkbox" defaultChecked className="accent-sage" />
            </div>

            <div className="flex justify-between items-center py-2 border-b border-cream-dark">
              <div>
                <p className="font-semibold text-sage-dark">High-Alert Ringing sound</p>
                <p className="text-3xs text-sage-dark/50">Loud siren sound during active SOS signals (ignores silent mode)</p>
              </div>
              <input type="checkbox" defaultChecked className="accent-sage" />
            </div>
          </div>
          <button onClick={() => alert('Preferences Updated')} className="w-full py-2.5 bg-sage hover:bg-sage-dark text-white rounded-xl font-semibold text-xs cursor-pointer shadow-xs">
            Save Preferences
          </button>
        </div>
      </div>
    `
  },
  "check-in-system": {
    title: "Safety Check-In System",
    subtitle: "Calibrate timing parameters for morning arrivals, route walks, and evening safety circles.",
    category: "Check-in System",
    iconName: "Shield",
    content: `
      <div className="max-w-xl mx-auto space-y-6">
        <div className="bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs space-y-4">
          <h3 className="font-display font-bold text-sm text-sage-dark">Current Check-in Channels</h3>
          
          <div className="space-y-3 text-xs font-sans font-medium">
            <div className="p-3 bg-cream-dark/30 border border-sage-light/20 rounded-xl flex justify-between items-center">
              <div>
                <p className="font-semibold text-sage-dark">🏫 Morning School Arrival</p>
                <p className="text-3xs text-sage-dark/60 font-semibold">Checks school geofence by 8:45 AM daily</p>
              </div>
              <span className="text-3xs text-sage font-bold uppercase">Active</span>
            </div>
            
            <div className="p-3 bg-cream-dark/30 border border-sage-light/20 rounded-xl flex justify-between items-center">
              <div>
                <p className="font-semibold text-sage-dark">🌳 Afternoon Park Crossing</p>
                <p className="text-3xs text-sage-dark/60 font-semibold">Checks park geofence by 4:00 PM daily</p>
              </div>
              <span className="text-3xs text-sage font-bold uppercase">Active</span>
            </div>
          </div>
        </div>
      </div>
    `
  },
  "safety-circle-management": {
    title: "Safety Circle Management",
    subtitle: "Invite backing responders, sync guardian contact nodes, and specify phone call permissions.",
    category: "Safety Circle",
    iconName: "Users",
    content: `
      <div className="max-w-xl mx-auto space-y-6">
        <div className="bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs space-y-4">
          <h3 className="font-display font-bold text-sm text-sage-dark">Safety Circle Contacts</h3>
          
          <div className="space-y-3 font-sans font-medium">
            <div className="p-3 bg-cream border border-sage-light/20 rounded-xl flex justify-between items-center">
              <div className="flex items-center space-x-2 text-xs">
                <span>👩</span>
                <span className="font-semibold text-sage-dark">Sarah Jenkins (Mom)</span>
              </div>
              <span className="text-3xs text-sage font-bold uppercase">Primary</span>
            </div>
            
            <div className="p-3 bg-cream border border-sage-light/20 rounded-xl flex justify-between items-center">
              <div className="flex items-center space-x-2 text-xs">
                <span>👨</span>
                <span className="font-semibold text-sage-dark">Uncle Dave (Adult Contact)</span>
              </div>
              <span className="text-3xs text-sky font-bold uppercase">Secondary</span>
            </div>
          </div>

          <button onClick={() => alert('Invite Sent!')} className="w-full py-2.5 border border-dashed border-sage-light text-sage hover:bg-sage-light/10 rounded-xl text-xs font-semibold cursor-pointer transition-all">
            + Invite Backup Guardian
          </button>
        </div>
      </div>
    `
  },
  "subscription-management": {
    title: "Subscription & Licensing Management",
    subtitle: "Sync payment methods, switch subscription tiers, and review detailed invoice history.",
    category: "Subscription management",
    iconName: "CreditCard",
    content: `
      <div className="max-w-xl mx-auto space-y-6">
        <div className="bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs space-y-6">
          <div className="flex justify-between items-center border-b border-cream-dark pb-4">
            <div>
              <span className="text-3xs text-sky font-bold uppercase tracking-wider">Current Tier</span>
              <h4 className="text-lg font-display font-bold text-sage-dark">Premium Guard Plan</h4>
            </div>
            <span className="px-3 py-1 bg-sage-light text-sage rounded-full text-xs font-bold">$12.99 / mo</span>
          </div>

          <div className="space-y-3 text-xs font-sans font-medium">
            <span className="text-[10px] text-sage-dark/50 uppercase block font-bold">Billing logs</span>
            <div className="flex justify-between py-1 border-b border-cream-dark">
              <span>June 2026 Invoice #0192</span>
              <span className="text-sage-dark/60 font-semibold">$12.99 (Paid)</span>
            </div>
            <div className="flex justify-between py-1">
              <span>May 2026 Invoice #0171</span>
              <span className="text-sage-dark/60 font-semibold">$12.99 (Paid)</span>
            </div>
          </div>
        </div>
      </div>
    `
  },
  "mock-payment-flow": {
    title: "Mock Apple Pay Checkout Flow",
    subtitle: "Calibrate your premium license subscription using Face ID / Touch ID simulator.",
    category: "Mock Payment",
    iconName: "CreditCard",
    content: `
      <div className="max-w-sm mx-auto bg-slate-900 rounded-[50px] p-3 shadow-2xl border-4 border-slate-700/80 h-[560px] overflow-hidden">
        <div className="w-full h-full bg-cream rounded-[40px] overflow-hidden flex flex-col justify-between p-6 pt-8 relative">
          <div className="text-center pt-8 space-y-3">
            <span className="text-3xs font-bold text-sage bg-sage-light px-2 py-0.5 rounded-full uppercase">Premium Guard Sync</span>
            <h4 className="text-base font-display font-bold text-sage-dark">Verification Code</h4>
            <p className="text-2xs text-sage-dark/65 px-4 font-semibold leading-relaxed">Please authenticate with fingerprint to secure license keys.</p>
          </div>
          
          <button onClick={() => { alert('Fingerprint verified!'); }} className="w-20 h-20 rounded-full border-2 border-sage bg-sage-light/30 hover:scale-105 transition-all flex items-center justify-center mx-auto cursor-pointer">
            <span className="text-3xl">👤</span>
          </button>
          
          <Link href="/" className="w-full py-2.5 text-center border border-sage/20 text-sage rounded-xl text-xs font-semibold cursor-pointer">
            Cancel
          </Link>
        </div>
      </div>
    `
  },
  "onboarding-flow": {
    title: "Application Onboarding Journey",
    subtitle: "Complete our age gate and parent consent pin procedures to sync active child profiles.",
    category: "Onboarding Flow",
    iconName: "UserCheck",
    content: `
      <div className="max-w-xl mx-auto space-y-6">
        <div className="bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs space-y-4">
          <h3 className="font-display font-bold text-sm text-sage-dark">Interactive Steps</h3>
          <p className="text-xs text-sage-dark/70 leading-relaxed font-semibold">
            Trust Buddy sets up profiles cleanly by validating ages and checking consent PINs.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center text-xs pt-2">
            <div className="p-4 bg-cream rounded-2xl border border-sage-light/20">
              <span className="text-xl block">1</span>
              <p className="font-bold text-sage-dark mt-1">Age verification</p>
              <p className="text-[10px] text-sage-dark/50 font-semibold mt-0.5">Slider verifying child age</p>
            </div>
            <div className="p-4 bg-cream rounded-2xl border border-sage-light/20">
              <span className="text-xl block">2</span>
              <p className="font-bold text-sage-dark mt-1">Parent pin check</p>
              <p className="text-[10px] text-sage-dark/50 font-semibold mt-0.5">Authorization code verification</p>
            </div>
            <div className="p-4 bg-cream rounded-2xl border border-sage-light/20">
              <span className="text-xl block">3</span>
              <p className="font-bold text-sage-dark mt-1">Face ID config</p>
              <p className="text-[10px] text-sage-dark/50 font-semibold mt-0.5">Biometric logs synchronization</p>
            </div>
          </div>
        </div>
      </div>
    `
  },
  "age-verification-flow": {
    title: "Verify Child Age Gate",
    subtitle: "COPPA compliance mandates age gate checks before setting up workspace credentials.",
    category: "Age verification",
    iconName: "UserCheck",
    content: `
      <div className="max-w-md mx-auto bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs space-y-6 text-center">
        <h3 className="font-display font-bold text-sm text-sage-dark">Enter Child's Age</h3>
        <p className="text-xs text-sage-dark/70 px-4 leading-relaxed font-semibold">Please select your child's age to calibrate default privacy parameters.</p>
        
        <div className="py-6 space-y-4">
          <span className="text-3xl font-bold font-display text-sage">10 Years Old</span>
          <input type="range" min="5" max="18" defaultValue="10" className="w-full accent-sage h-1.5 bg-sage-light rounded-lg cursor-pointer" />
        </div>
        
        <button onClick={() => alert('Age Confirmed')} className="w-full py-2.5 bg-sage hover:bg-sage-dark text-white font-semibold rounded-xl text-xs cursor-pointer shadow-xs">
          Confirm Age Check
        </button>
      </div>
    `
  },
  "parent-consent-flow": {
    title: "Verifiable Parental Consent Code",
    subtitle: "Submit parent verification email codes to approve and activate the child's secure chat log.",
    category: "Parent Consent",
    iconName: "Shield",
    content: `
      <div className="max-w-md mx-auto bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs space-y-6 text-center">
        <h3 className="font-display font-bold text-sm text-sage-dark">Enter Consent PIN</h3>
        <p className="text-xs text-sage-dark/70 leading-relaxed font-semibold">We emailed an approval code to your parent. Enter the code below.</p>
        
        <div className="flex justify-center gap-3 py-4">
          {[1,2,3,4].map((i) => (
            <input key={i} type="text" maxLength={1} placeholder="•" className="w-10 h-12 text-center text-lg font-bold border border-sage-light rounded-xl outline-hidden focus:border-sage shadow-2xs" />
          ))}
        </div>
        
        <button onClick={() => alert('PIN Approved!')} className="w-full py-2.5 bg-sage hover:bg-sage-dark text-white font-semibold rounded-xl text-xs cursor-pointer shadow-xs">
          Approve Account Activation
        </button>
      </div>
    `
  },
  "biometric-verification-flow": {
    title: "Biometric Scanning Activation",
    subtitle: "Sync local Face ID credentials to bypass PIN entries during safety route notifications.",
    category: "Biometric Config",
    iconName: "UserCheck",
    content: `
      <div className="max-w-md mx-auto bg-white border border-sage-light/20 p-6 rounded-3xl shadow-xs text-center space-y-6">
        <h3 className="font-display font-bold text-sm text-sage-dark">Configure Face ID</h3>
        <p className="text-xs text-sage-dark/70 leading-relaxed font-semibold">We use Apple's local Face ID framework. No face data is synced to cloud servers.</p>
        
        <div className="w-20 h-20 rounded-full border-2 border-sage bg-sage-light/20 mx-auto flex items-center justify-center text-sage animate-pulse">
          <span className="text-3xl">👤</span>
        </div>
        
        <button onClick={() => alert('Face ID Enabled!')} className="w-full py-2.5 bg-sage hover:bg-sage-dark text-white font-semibold rounded-xl text-xs cursor-pointer shadow-xs">
          Enable Face ID Lock
        </button>
      </div>
    `
  }
};

// Create folders & files
Object.entries(pages).forEach(([slug, details]) => {
  const dirPath = path.join(__dirname, "..", "src", "app", slug);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
  
  const fileContent = `"use client";

import ShowcasePage from "@/components/ShowcasePage";
import { Shield, Sparkles, MapPin, Compass, Lock, UserCheck, Clock, Users, BookOpen, Smile, CreditCard, Settings2, MessageSquare, ShieldAlert } from "lucide-react";
import Link from "next/link";
import ChatDemo from "@/components/ChatDemo";
import ExplainTool from "@/components/ExplainTool";
import InteractiveMap from "@/components/InteractiveMap";

export default function Page() {
  return (
    <ShowcasePage
      title="${details.title}"
      subtitle="${details.subtitle}"
      category="${details.category}"
      icon={<${details.iconName} className="w-3.5 h-3.5" />}
    >
      ${details.content}
    </ShowcasePage>
  );
}
`;

  fs.writeFileSync(path.join(dirPath, "page.tsx"), fileContent, "utf8");
  console.log(`Generated: ${slug}/page.tsx`);
});

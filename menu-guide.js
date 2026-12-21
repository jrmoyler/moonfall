// The illustrated field guide. One tab per question a new player asks.
import { colors } from "./sim.js";
import { controlsHTML, em } from "./menu-ui.js";

const [ICE, FIRE, BOLT] = colors;
const GOLD = "#ffe1a0",
  GREEN = "#7ff0b4",
  ROSE = "#ff9aa8";
const card = (id, tint, title, text) =>
  `<li>${em(id, tint)}<div><h4>${title}</h4><p>${text}</p></div></li>`;
const list = (...cards) => '<ul class="lore">' + cards.join("") + "</ul>";

// Schools at the corners, the reaction of each pair on the edge between them.
const triangle =
  '<figure class="triangle" role="img" aria-label="Frost and Ember cause Thermal shock. Frost and Storm cause Conductive ice. Ember and Storm cause Plasma flare.">' +
  '<svg viewBox="0 0 440 330" aria-hidden="true"><defs>' +
  [["fe", ICE, FIRE, "x1='1' x2='0'"], ["fs", ICE, BOLT, "x1='0' x2='1'"], ["es", FIRE, BOLT, "x1='0' x2='1' y2='0'"]]
    .map(([id, a, b, dir]) => `<linearGradient id="${id}" ${dir.includes("y2") ? dir : dir + " y1='0' y2='1'"}><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`)
    .join("") +
  '</defs><g fill="none" stroke-linecap="round">' +
  [["M194 92Q152 142 104 206", "fe"], ["M246 92Q288 142 336 206", "fs"], ["M122 252Q220 268 318 252", "es"]]
    .map(([d, id]) => `<path d="${d}" stroke="url(#${id})" stroke-width="11" opacity=".18"/><path d="${d}" stroke="url(#${id})" stroke-width="3"/>`)
    .join("") +
  '</g><g text-anchor="middle" class="names"><text x="220" y="122">Frost</text><text x="76" y="314">Ember</text><text x="364" y="314">Storm</text></g>' +
  '<g class="pair"><text x="130" y="132" text-anchor="end">Thermal shock</text><text x="310" y="132">Conductive ice</text><text x="220" y="296" text-anchor="middle">Plasma flare</text></g></svg>' +
  em("frost", ICE, "n0") + em("ember", FIRE, "n1") + em("storm", BOLT, "n2") + "</figure>";

// A hooded mage with a staff, standing on the point it is drawn from.
const mage = (x, y, tint, extra = "") =>
  `<g transform="translate(${x} ${y})" ${extra}><ellipse cy="2" rx="24" ry="6" fill="${tint}" opacity=".22"/>` +
  `<path d="M0-62C5-58 7-52 8-46L20-41Q10-38 9-34C16-26 19-12 21 0Q0 6-21 0C-19-12-16-26-9-34Q-10-38-20-41L-8-46C-7-52-6-60 0-62Z" fill="#16294a" stroke="${tint}" stroke-width="1.6" stroke-linejoin="round"/>` +
  `<path d="M-6-38Q0-32 6-38L4-29Q0-26-4-29Z" fill="#050b16"/><path d="M0-26V1M-9-20Q-12-8-12 1M9-20Q12-8 12 1" stroke="${tint}" stroke-width="1" fill="none" opacity=".5"/>` +
  `<path d="M22 2L25-52" stroke="#c4a875" stroke-width="2.4" stroke-linecap="round"/><circle cx="25" cy="-57" r="9" fill="${tint}" opacity=".25"/><circle cx="25" cy="-57" r="4" fill="#fff" stroke="${tint}" stroke-width="2"/></g>`;
// A comet-shaped bolt: head at x, y with its tail trailing the given way.
const bolt = (x, y, turn, tint) =>
  `<g transform="translate(${x} ${y}) rotate(${turn})"><path d="M9 0Q0 13-92 0Q0-13 9 0Z" fill="${tint}" opacity=".28"/><path d="M7 0Q0 7-62 0Q0-7 7 0Z" fill="${tint}"/><circle r="4" fill="#fff"/></g>`;

const novaArt =
  '<figure role="img" aria-label="A bolt that enters the ring around you during Nova flies back to its caster."><svg viewBox="0 0 440 170" aria-hidden="true">' +
  `<defs><radialGradient id="dome"><stop offset=".55" stop-color="${ICE}" stop-opacity=".02"/><stop offset=".93" stop-color="${ICE}" stop-opacity=".3"/><stop offset="1" stop-color="${ICE}" stop-opacity="0"/></radialGradient></defs>` +
  `<ellipse cx="104" cy="128" rx="92" ry="26" fill="url(#dome)"/><path d="M14 126A90 98 0 0 1 194 126" fill="${ICE}10" stroke="${ICE}" stroke-width="2"/><path d="M24 126A80 88 0 0 1 184 126" fill="none" stroke="${ICE}" opacity=".35"/>` +
  mage(104, 130, ICE) + mage(394, 130, ROSE, 'class="face"') +
  bolt(214, 58, 180, ROSE) + bolt(326, 104, 0, ICE) +
  `<path d="M190 76Q194 90 210 94Q194 98 190 112Q186 98 170 94Q186 90 190 76Z" fill="#fff" opacity=".9"/><path d="M200 58Q226 78 236 104" fill="none" stroke="${ICE}" stroke-width="2" stroke-dasharray="3 6" opacity=".7"/>` +
  '<g class="names" text-anchor="middle"><text x="104" y="160">You</text><text x="394" y="160">Rival</text></g><g class="pair" text-anchor="middle"><text x="276" y="38">Bolt in</text><text x="276" y="136">Sent back</text></g></svg></figure>';

const stepArt =
  '<figure role="img" aria-label="Blink straight through a bolt to perform a Moonstep."><svg viewBox="0 0 440 170" aria-hidden="true">' +
  `<defs><linearGradient id="dash"><stop stop-color="${GOLD}" stop-opacity="0"/><stop offset=".7" stop-color="${GOLD}" stop-opacity=".8"/><stop offset="1" stop-color="${GOLD}" stop-opacity="0"/></linearGradient></defs>` +
  `<path d="M90 124Q220 108 344 126Q360 100 344 76Q220 92 90 100Z" fill="url(#dash)" opacity=".35"/><path d="M100 124H326M112 100H322M126 78H318" stroke="url(#dash)" stroke-width="2"/>` +
  mage(80, 130, GOLD, 'opacity=".45"') + mage(350, 130, GOLD) + bolt(216, 118, 90, ROSE) +
  '<g class="names" text-anchor="middle"><text x="80" y="160">Before</text><text x="350" y="160">After</text></g><g class="pair"><text x="236" y="44">Hostile bolt</text></g></svg></figure>';

// Mirrors omens.js, so the guide also reads in a build without it.
const omens = [
  { id: "bloodmoon", tint: ROSE, name: "Crimson Tide", text: "Wounding a mage heals you a little. Green shards heal half." },
  { id: "silence", tint: BOLT, name: "The Hush", text: "Learned moves return half as fast. Crowns charge twice as fast." },
  { id: "comet", tint: GOLD, name: "Comet Night", text: "Comets strike where magi linger, and stars fall more often." },
  { id: "mirror", tint: ICE, name: "Mirror Sky", text: "Bolts rebound once from pillars and the arena’s edge." },
  { id: "gale", tint: GREEN, name: "Turning Gale", text: "A turning wind bends every bolt and speeds those who walk with it." },
  { id: "abundance", tint: GOLD, name: "Harvest Moon", text: "Shards grow all match long, and every fallen mage leaves two." },
];

const pages = [
  ["Basics", () =>
    '<p class="lead">Outlast every rival. The eclipse closes around the arena, and staying outside it hurts.</p>' +
    list(
      card("kill", GOLD, "Fight", "Aim and cast at rivals. Hold your auto-aim control to target the nearest one."),
      card("eclipse", ROSE, "Stay inside", "The safe circle shrinks. When it closes completely, everyone takes damage."),
      card("star", GOLD, "Use cover", "Pillars block bolts until they break."),
      card("nova", ICE, "Watch the ground", "Red circles in the Caldera mark where a meteor will land."),
    )],
  ["Schools", () =>
    '<p class="lead">Your first hit marks a rival for 3 seconds. Switch school and hit again to set off a reaction.</p>' +
    '<div class="split">' + triangle +
    list(
      card("frost", ICE, "Frost", "Slows the target. With Ember: <b>Thermal shock</b>, 14 extra damage."),
      card("ember", FIRE, "Ember", "Burns over time. With Storm: <b>Plasma flare</b>, a blast that hits nearby rivals."),
      card("storm", BOLT, "Storm", "Jumps to a second rival. With Frost: <b>Conductive ice</b>, a brief stun."),
      card("crown", GOLD, "Crown", "Deal damage to fill the meter. At 100%, unleash your school’s strongest spell."),
    ) + "</div>"],
  ["Defence", () =>
    '<p class="lead">Nova and Blink do more than save you. Timed well, both turn the fight.</p>' +
    '<div class="pairs"><section><h4>Nova returns bolts</h4>' + novaArt +
    "<p>Nova sends back bolts within 2.8 metres, clears bolts within 5 metres and shields you for a moment.</p></section>" +
    "<section><h4>Moonstep</h4>" + stepArt +
    "<p>Blink through a hostile bolt. Most of the Blink cooldown returns and your Crown gains charge. In a normal Blink, the echo you leave behind repeats your casts.</p></section></div>"],
  ["Arena", () =>
    '<p class="lead">The ground rewards players who move.</p>' +
    list(
      card("crown", GOLD, "Gold seals", "Stand on one alone for 1.25 seconds. It fills your Crown and heals you a little."),
      card("heal", GREEN, "Green shard", "Restores health."),
      card("power", GOLD, "Gold shard", "Raises spell power, up to rank 5."),
      card("ward", ICE, "Ward shard", "Absorbs the next damage you take."),
      card("swift", BOLT, "Swift shard", "Makes you faster for a short time."),
      card("comet", GOLD, "Starfall", "A star lands after a 4-second warning and drops shards. Rivals will come too."),
    )],
  ["Omens", () =>
    '<p class="lead">Some matches begin under an omen, a rule that changes the whole fight for everyone. Its name appears as the match starts, and you can read it again when you pause.</p>' +
    '<ul class="lore omens">' +
    omens.map(({ id, tint, name, text }) => card(id, tint, name, text)).join("") +
    "</ul>" +
    list(card("gilded", GOLD, "Elite rivals", "Rivals with a special outline are stronger. Pick the moment to fight them."))],
  ["Controls", (device) => controlsHTML(device)],
];

export const guideHTML = (device) =>
  '<div class="tabs" role="tablist" aria-label="Guide sections">' +
  pages
    .map(
      ([name], i) =>
        `<button role="tab" id="guideTab${i}" aria-controls="guidePage${i}" aria-selected="${!i}">${name}</button>`,
    )
    .join("") +
  "</div>" +
  pages
    .map(
      ([, html], i) =>
        `<div class="page" role="tabpanel" tabindex="0" id="guidePage${i}" aria-labelledby="guideTab${i}"${i ? " hidden" : ""}>${html(device)}</div>`,
    )
    .join("");

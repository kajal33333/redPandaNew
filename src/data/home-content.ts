
export interface PlaceholderSection {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  note: string;
}

export interface FAQItem {
  q: string;
  /** Answer as an HTML string (render with dangerouslySetInnerHTML). */
  a: string;
}

// --- No Single Use Plastic --------------------------------------------------

export const noSingleUsePlastic: PlaceholderSection = {
  id: 'no-single-use-plastic',
  eyebrow: 'Our Promise to the Himalayas',
  title: 'No Single Use Plastic',
  body:
    'Red Panda Outpost is committed to keeping the Singalila ridge free of single-use plastic. During your stay you will find refillable water stations, biodegradable amenities, and plastic-free packaging across the property — gentle steps that help protect the fragile habitat we share with the red panda.',
  note: '',
};

// --- Farm to Table Alpine Cuisine ------------------------------------------

export const farmToTableAlpineCuisine: PlaceholderSection = {
  id: 'farm-to-table',
  eyebrow: 'Dining at the Outpost',
  title: 'Farm to Table Alpine Cuisine',
  body:
    'Simple, seasonal meals prepared with ingredients from the hills around Jaubari. Expect wholesome Himalayan flavours served in our rustic dining room — from morning tea by the hearth to comforting dinners after a day on the trails.',
  note: '',
};

// --- Traditional Tea House Refurbished -------------------------------------

export const traditionalTeaHouseRefurbished: PlaceholderSection = {
  id: 'tea-house',
  eyebrow: 'Our Story',
  title: 'A Traditional Tea House, Refurbished',
  body:
    'Red Panda Outpost began as a humble wooden teahouse stewarded by a local family. Thoughtfully refurbished, it still carries that legacy — exposed timber, stone walls, and bukhari hearths where travellers gather over hot meals and shared stories by the fire.',
  note: '',
};

// --- Bespoke Red Panda Expedition ------------------------------------------

export const bespokeRedPandaExpedition: PlaceholderSection = {
  id: 'bespoke-expedition',
  eyebrow: 'Signature Experience',
  title: 'Bespoke Red Panda Expedition',
  body:
    'Track the elusive red panda through Singalila’s high forests with our experienced local trackers. Every expedition is shaped around you — from quiet morning walks to patient observation deep in the canopy.',
  note: '',
};

// --- Lama Chanting ----------------------------------------------------------

export const lamaChanting: PlaceholderSection = {
  id: 'lama-chanting',
  eyebrow: 'Cultural Experience',
  title: 'Lama Chanting at Dawn',
  body:
    'Begin your morning to the quiet resonance of lama chanting from the monastery near Jaubari — a gentle Himalayan tradition that welcomes the first light over the ridges.',
  note: '',
};

// --- Birds and Birdwatching -------------------------------------------------

export const birdsAndBirdwatching: PlaceholderSection = {
  id: 'birds-birdwatching',
  eyebrow: 'Wildlife & Birding',
  title: 'Birds and Birdwatching',
  body:
    'The oak and rhododendron forests around Jaubari are alive with Himalayan birdlife. Join our spotters for slow, unhurried mornings with binoculars and field guides, watching birds without disturbing their natural behaviour.',
  note: '',
};

// --- Hiking and Nature Trails ----------------------------------------------

export const hikingAndNatureTrails: PlaceholderSection = {
  id: 'hiking-nature-trails',
  eyebrow: 'Explore the Ridge',
  title: 'Hiking and Nature Trails',
  body:
    'Step straight from the outpost onto forest trails that wind through rhododendron groves, oak woodlands, and misty ridgelines. Choose a short nature walk or set out toward Singalila’s ridge paths — the mountains begin at your doorstep.',
  note: '',
};

// --- Mountain Stay ----------------------------------------------------------

export const ridgeStay: PlaceholderSection = {
  id: 'mountain-stay',
  eyebrow: 'Your Mountain Stay',
  title: 'Stay at the Red panda outpost',
  body:
    'Settle into six thoughtfully designed wooden rooms with attached bathrooms, warm bukhari hearths, and unhurried Himalayan hospitality — a quiet, intimate refuge on the misty Jaubari ridge.',
  note: '',
};

// --- FAQs -------------------------------------------------------------------

export const faqs = {
  id: 'faqs',
  eyebrow: 'Frequently Asked Questions',
  title: 'Frequently Asked Questions',
  note: '',
  items: [
    {
      q: 'What is the best way to reach Singalila?',
      a: `
        <p>For Indian travelers and inbound travelers, the preferred port of arrival and departure is <strong>Bagdogra airport (IXB)</strong> in Siliguri, West Bengal. The drive to Singalila National Park can take up to 5 hours, with the last stretch of 1-1.5 hours being covered in <strong>4x4 Boleros</strong>.</p>
        <p>International guests traveling from within Nepal have the option to arrive in and depart from <strong>Bhadrapur airport (BDP)</strong>, also known as <strong>Chandragadhi airport</strong>. The drive to Singalila National Park can take approximately 3.5 hours. Visitors will need to go through immigration at the <strong>Kakarbhitta border</strong> in Nepal and will require a <strong>valid multiple entry tourist visa for Nepal and a multiple entry tourist visa for India</strong>.</p>
      `,
    },
    {
      q: 'When is the best time to visit Singalila National Park?',
      a: `
        <p>Singalila National Park is beautiful all year round, and barring the monsoons when the park is shut, every season offers its own delights.</p>
        <p>The <strong>autumn months of October and November</strong> promise clear skies, pleasant weather with average temperatures between 10-15°C, and stunning views of the snow-clad Eastern Himalayas. Singalila is home to over 600 species of orchids, most of which can be found blooming amidst fall colours.</p>
        <p><strong>December to February is the peak winter season</strong> where temperatures can dip below 0°C, as snowfall transforms the park into a surreal wonderland. <strong>January to March is the mating season for Red Pandas.</strong></p>
        <p>From <strong>March to May</strong>, spring turns the forest into a colourful canvas with rhododendron, magnolia and azalea flowers in full bloom. This is an excellent time to observe the otherwise solitary Red Panda with its cubs. Spring turns Singalila into a paradise for trekkers and birdwatchers, with temperatures hovering between 10-15°C.</p>
        <p>During the monsoon from <strong>June to September</strong>, our homestay and the park remain shut due to heavy rainfall in this hilly region.</p>
      `,
    },
    {
      q: 'What are some places one can visit around Singalila National Park?',
      a: `
        <p>A visit to Singalila National Park can be clubbed with one or more of the following towns for an adventure that offers a glimpse into the cultural and natural beauty of the region.</p>
        <p><strong>Darjeeling, India</strong> – Known as the "<strong>Queen of the Hills</strong>," Darjeeling is a charming colonial-era town renowned globally for its <strong>tea gardens, breathtaking views of Kanchenjunga - the third highest peak in the world, and the UNESCO-listed Darjeeling Himalayan Railway (Toy Train)</strong>. Visitors can explore attractions like <strong>Tiger Hill for sunrise, the lush tea estates growing Darjeeling tea</strong> (the first Indian product to receive a GI tag) <strong>and the vibrant Mall Road</strong>.</p>
        <p>The <strong>Padmaja Naidu Himalayan Zoological Park</strong> in Darjeeling stands as a beacon of conservation in the Eastern Himalayas. It is renowned for successfully breeding and reintroducing endangered species like the red panda into the wild, with several females giving birth post-release, and houses one of Southeast Asia's most successful snow leopard breeding initiatives. Visitors to the zoo can gain insight into the meticulous work involved in wildlife conservation, making it a must-visit destination for those passionate about nature and biodiversity.</p>
        <p><strong>Mirik, India</strong> – A quaint hill station surrounded by <strong>tea gardens, orange orchards, and dense pine forests</strong>, Mirik is a two hour drive from Singalila National Park. Visitors can take a peaceful boat ride on <strong>Sumendu Lake</strong> with the Himalayas in the backdrop. <strong>Bokar Monastery and Thurbo Tea Estate</strong>, one of the largest tea estates in the area, offer glimpses into the region’s serene charm.</p>
        <p><strong>Siliguri, India</strong> – Often referred to as the gateway to northern Bengal and Northeast India, Siliguri is a bustling town that mixes modernity and tradition. The city is a regional hub for <strong>shopping, local food, music and wildlife experiences like the Mahananda Wildlife Sanctuary</strong>.</p>
        <p><strong>Ilam, Nepal – The tea capital of Nepal</strong>, Ilam is a picturesque hill town known for its <strong>rolling tea gardens, misty hills, and serene monasteries</strong>. A visit here offers an insight into <strong>Nepal’s thriving tea industry and its cultural diversity</strong>, along with opportunities for <strong>hiking, birdwatching, and experiencing the warm hospitality of local communities</strong>.</p>
      `,
    },
    {
      q: 'What are some other activities one can experience around Singalila?',
      a: `
        <p>Singalila and the surrounding hills offer a variety of activities for nature lovers, wildlife enthusiasts and trekkers. Apart from embarking on an expedition to track the elusive red panda, here are some immersive and engaging things to do when you spend a few days in the region.</p>
        <ul>
          <li>Birdwatching</li>
          <li>Trekking and Nature Walks</li>
          <li>Sunrise Views of the Eastern Himalayas</li>
          <li>Stargazing</li>
        </ul>
      `,
    },
    {
      q: 'What protocols must visitors follow when tracking and observing wildlife at Singalila?',
      a: `
        <p>Observing the Red Panda in the wild is a once-in-a-lifetime experience. We limit our viewing time up to 30 minutes for a specific sighting. Guests can observe these elusive creatures from a safe distance, so as not to stress them. People must refrain from climbing trees, sudden movements or going very close to the animals to keep the experience enjoyable and ethical. It is also important to note that we do not allow tape lure for birds.</p>
      `,
    },
  ] as FAQItem[],
};

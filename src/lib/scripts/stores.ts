export type Photo = { file: string; alt: string; caption?: string };

export type Store = {
	slug: string; // matches the photo folder
	name: string;
	neighborhood: string;
	price: {
		text: string;
		range: [number, number];
		// $1, $10, $100, $1000, etc. 1-2 means $10-$100
	};
	type: {
		consignment: boolean;
		vintage: boolean;
		thrift: boolean;
		retail: boolean;
	};
	description: string;
	position?: { x: number; y: number }; // in map units (the map is 1000 x 800)
	gallery: Photo[];
	purchases: Photo[];
};

export const visitors: Store[] = [
	{
		slug: 'diversity-consignment',
		name: 'Diversity Consignment',
		neighborhood: 'Jamaica Plain',
		price: {
			text: '$10-100+',
			range: [1, 2]
		},
		type: {
			consignment: true,
			vintage: true,
			thrift: true,
			retail: false
		},
		description:
			'A bizarre two-story shop with a wide range of contemporary, vintage, and designer. Even among secondhand variety stores, it’s a unique beast: they have a unisex sizing model, run styling sessions, and mend their clothing in-house. Though they’re a bit less picky than I’d like overall, the designer rack is eclectic and unexpected. The staff at Diversity are doing a lot to make cool clothing more accessible in Boston.',
		position: { x: 320, y: 675 },
		gallery: [
			{
				file: 'downstairs.jpg',
				alt: 'A moody, colorfully lit room with circular racks of outerwear in the center, bottoms in straight racks along the side, and vinyl hung on the walls.',
				caption:
					'The downstairs floor of Diversity Consignment, containing vintage outerwear pieces, vinyl, and the designer archive.'
			},
			{
				file: 'upstairs.jpg',
				alt: 'A bright room with a large brick wall, containing circular racks of clothing, with t-shirts hung on the walls.'
			}
		],
		purchases: [
			{
				file: 'vintage-trucker.webp',
				alt: 'A light brown suede trucker jacket with a button front.',
				caption: 'A vintage suede trucker jacket, purchased for $60.'
			}
		]
	},
	{
		slug: '40-south-st-vintage',
		name: '40 South St. Vintage',
		neighborhood: 'Jamaica Plain',
		price: {
			text: '$20-200+',
			range: [1, 2]
		},
		type: {
			consignment: false,
			vintage: true,
			thrift: false,
			retail: false
		},
		description:
			'Some of the best true vintage in Boston, shoved into a store the size of a shoebox. A good mix of men’s, women’s, and accessories, sourced (at least in part) via shady briefcase deals in the DTW parking lot. Hilken knows what she has, so don’t expect many steals, but her shop acts as a fantastic curated counterpart to Diversity’s grab bag.',
		position: { x: 300, y: 720 },
		gallery: [
			{
				file: 'shoe-wall.jpg',
				alt: 'A densely packed shelf of vintage footwear, flanked by racks of vests and bags.'
			}
		],
		purchases: []
	},
	{
		slug: 'alan-bilzerian',
		name: 'Alan Bilzerian',
		neighborhood: 'Back Bay (Newbury)',
		price: {
			text: '$100-1000+',
			range: [2, 3]
		},
		type: {
			consignment: false,
			vintage: false,
			thrift: false,
			retail: true
		},
		description:
			'A well-preserved piece of Boston fashion history. Starting in Worcester as The Body Shop and later Moon Clothing, Alan and Bê Bilzerian’s current Boston storefront pioneered Japanese designer clothing in the United States. Their legacy still lives on in this mostly black ensemble along Newbury St. You’ll find Junya Watanabe, Marc Le Bihan, Carol Christian Poell, Rick Owens, Guidi, and more. It’s weird, wildly unaffordable, but so much fun.',
		position: { x: 580, y: 390 },
		gallery: [
			{
				file: 'storefront.jpg',
				alt: 'The storefront of Alan Bilzerian, a brick building with a large display window and front door.'
			},
			{
				file: 'moon-clothing.jpg',
				alt: 'Two women walking in front of the Moon Clothing storefront, with half the wall featuring "MOON" painted alternating normal type and negative space.',
				caption:
					'Alan and Bê’s second storefront, Moon Clothing, on Highland St. in Worcester, MA. Photo courtesy of the Worcester Telegram and ARCHIVE.pdf.'
			}
		],
		purchases: []
	},
	{
		slug: 'castanet',
		name: 'Castanet',
		neighborhood: 'Back Bay (Newbury)',
		price: {
			text: '$50-500+',
			range: [1, 2]
		},
		type: {
			consignment: true,
			vintage: false,
			thrift: false,
			retail: false
		},
		description:
			'The best women’s consignment the city has to offer. A big heap of the Boston palette—Our Legacy, The Row, Akris—but also a surprising number of picks from Margiela, Yohji, and Rick. Skip Covet and come here instead.',
		position: { x: 540, y: 420 },
		gallery: [],
		purchases: []
	},
	{
		slug: 'the-garment-district',
		name: 'The Garment District',
		neighborhood: 'Cambridge (Kendall)',
		price: {
			text: '$1-50+',
			range: [0, 1]
		},
		type: {
			consignment: false,
			vintage: true,
			thrift: true,
			retail: false
		},
		description:
			'A Kendall Square staple since the 80s, and thankfully here to stay. Upstairs is curated contemporary and vintage (check the designer racks, priced the same as the rest of the floor), and downstairs is a massive pay-by-the-pound pile. I own more from here than anything else in the city, a $27 pair of Ann Demeulemeester pants included.',
		position: { x: 470, y: 270 },
		gallery: [
			{
				file: 'pile.jpg',
				alt: 'A pink room with a large pile of clothing at the center and a few people rummaging through it. The right side has a sign that reads "WAREHOUSE REAR 200 BROADWAY".',
				caption:
					'The Garment District’s downstairs pay-by-the-pound pile, where I’ve found plenty of plain t-shirts, scrap denim, and trousers for upcycling.'
			}
		],
		purchases: [
			{
				file: 'vintage-vest.webp',
				alt: 'A black leather vest with zip pockets and a zipper closure.',
				caption: 'A vintage leather vest, purchased for $24.'
			},
			{
				file: 'mi-ami-sweater.webp',
				alt: 'A black knit sweater with frayed scalloped edges and arm cuffs.',
				caption: 'A Mi Ami sweater, purchased for $17.'
			},
			{
				file: 'ann-pants.webp',
				alt: 'A pair of black Ann Demeulemeester trousers with a straight leg and zip fly.',
				caption: 'A pair of Ann Demeulemeester trousers, purchased for $27.'
			},
			{
				file: 'odlr-jacket.webp',
				alt: 'A grey double-breasted houndstooth Oscar de la Renta jacket with a button front.',
				caption: 'An Oscar de la Renta jacket, purchased for $24.'
			},
			{
				file: 'ae-tee.webp',
				alt: 'A crew-neck t-shirt with thin horizontal black-and-white stripes.',
				caption: 'An American Eagle t-shirt, purchased for $0.80.'
			},
			{
				file: 'white-tee.webp',
				alt: 'A plain white crew-neck t-shirt.',
				caption: 'A plain white t-shirt, purchased for $0.80.'
			},
			{
				file: 'zara-jean-jacket.webp',
				alt: 'A light blue uneven wash denim jacket with a button front and two chest pockets.',
				caption: 'A Zara denim jacket, purchased for $19.'
			}
		]
	},
	{
		slug: 'keezers-and-we-thieves',
		name: 'Keezer’s Classic Clothing & We Thieves',
		neighborhood: 'Cambridge (Porter)',
		price: {
			text: '$40-200+',
			range: [1, 2]
		},
		type: {
			consignment: false,
			vintage: true,
			thrift: false,
			retail: false
		},
		description:
			'Located right across the street from each other yet entirely unaffiliated, these two are a good one-two punch for high-quality vintage. Keezer’s is the place for secondhand suiting, with a wide size range and extremely knowledgeable staff. We Thieves is a small, well-curated and designer-leaning batch of men’s & women’s vintage with a great jewelry selection and outdoor sale rack. I frequent these two, even just to talk shop.',
		position: { x: 340, y: 180 },
		gallery: [],
		purchases: [
			{
				file: 'vintage-coat.webp',
				alt: 'A grey salt-and-pepper linen blend double-breasted coat with a waist belt and military details.',
				caption: 'A vintage coat, purchased from We Thieves for $140.'
			},
			{
				file: 'vintage-trousers.webp',
				alt: 'A pair of black wool trousers with a straight leg and zip fly.',
				caption: 'A pair of vintage trousers, purchased from We Thieves for $20.'
			}
		]
	}
];

export const locals: Store[] = [
	{
		slug: 'the-attic',
		name: 'The Attic',
		neighborhood: 'Cambridge (Harvard)',
		price: {
			text: '$20-60+',
			range: [1, 1]
		},
		type: {
			consignment: false,
			vintage: true,
			thrift: false,
			retail: false
		},
		description:
			'A well-curated and surprisingly well-priced vintage spot right outside Harvard’s main campus. Sports a large denim wall, bargain bins, and a ton of accessories. The selection tends to be trend-forward, with friendly staff.',
		position: { x: 350, y: 230 },
		gallery: [
			{
				file: 'back-wall.jpg',
				alt: 'A bright storefront with a yellow ceiling painted in a sunburst pattern. The left wall has two clothing racks with t-shirts and outerwear.',
				caption: 'The Attic’s back wall, where they keep men’s outerwear and tees.'
			}
		],
		purchases: []
	},
	{
		slug: 'thrifty-threads',
		name: 'Thrifty Threads',
		neighborhood: 'Brookline (Coolidge Corner)',
		price: {
			text: '$5-20+',
			range: [0, 1]
		},
		type: {
			consignment: false,
			vintage: false,
			thrift: true,
			retail: false
		},
		description:
			'Every Friday and Saturday from 12-3, the United Parish in Brookline gets turned into one of the best thrift shops in the city. Cute, cheap, and entirely volunteer-run.',
		position: { x: 300, y: 510 },
		gallery: [],
		purchases: []
	},
	{
		slug: 'matsu',
		name: 'MATSU',
		neighborhood: 'Beacon Hill',
		price: {
			text: '$200-2000+',
			range: [2, 3]
		},
		type: {
			consignment: false,
			vintage: false,
			thrift: false,
			retail: true
		},
		description:
			'Originally a tableware boutique, now sporting an incredibly unusual set of gothic, peasant-y womenswear brands. Stop by for an excuse to touch some Marc Le Bihan, Isabel Benenato, MA+, and other darkwear designers well outside my pay grade. Chat with Dava while you’re at it!',
		position: { x: 600, y: 350 },
		gallery: [
			{
				file: 'aerial.jpg',
				alt: 'A visually busy store filled with hats, yarn, jewels, glass cups, and multiple mannequins dressed in light, flowing fabric.',
				caption: 'Nearly half of MATSU’s tiny storefront.'
			}
		],
		purchases: []
	},
	{
		slug: 'riccardi',
		name: 'Riccardi',
		neighborhood: 'Back Bay (Newbury)',
		price: {
			text: '$100-2000+',
			range: [2, 3]
		},
		type: {
			consignment: false,
			vintage: false,
			thrift: false,
			retail: true
		},
		description:
			'The premier designer menswear boutique of the city. An absolutely astonishing set of brands, with underwhelming curation. They’ll have all the popular stuff from any given season, so it’s a solid place to find your size in-person before shopping secondhand.',
		position: { x: 560, y: 400 },
		gallery: [],
		purchases: []
	},
	{
		slug: 'the-brighton-emporium',
		name: 'The Brighton Emporium',
		neighborhood: 'Brighton',
		price: {
			text: '$20-100+',
			range: [1, 2]
		},
		type: {
			consignment: false,
			vintage: true,
			thrift: false,
			retail: false
		},
		description:
			'A vendor mart that knows its stuff. Not entirely clothing, but a much better selection for better prices than most multi-vendor marketplaces of this kind, though you’ll probably have to take the bus. It helps that I work directly across from it!',
		position: { x: 170, y: 360 },
		gallery: [],
		purchases: [
			{
				file: 'wilsons-leather.webp',
				alt: 'A black leather moto jacket with a cinched, corset-like waist.',
				caption: 'A Wilsons Leather moto jacket, purchased for $40.'
			}
		]
	},
	{
		slug: 'bobby-from-boston',
		name: 'Bobby From Boston',
		neighborhood: 'Lynn',
		price: {
			text: '$20-100+',
			range: [1, 2]
		},
		type: {
			consignment: false,
			vintage: true,
			thrift: false,
			retail: false
		},
		description:
			'Vintage jeans are stacked to the ceiling in this historic Lynn building, only open to the public on Sundays from 11-4. Pricy vintage, but some of the best of it around. Not easy to get to in the slightest unless you live close to North Station, but it’s way too good and way too iconic not to include.',
		gallery: [
			{
				file: 'store.jpg',
				alt: 'A room in a historic building with a pool table in the center, surrounded by racks and shelves of clothing.',
				caption:
					'It’s immediately clear how long Bobby From Boston has been around when looking inside.'
			}
		],
		purchases: []
	}
];

export const commentary: Store[] = [
	{
		slug: 'raspberry-beret-davis',
		name: 'Raspberry Beret',
		neighborhood: 'Somerville (Davis)',
		price: {
			text: '$40-200+',
			range: [1, 2]
		},
		type: {
			consignment: true,
			vintage: true,
			thrift: false,
			retail: false
		},
		description: 'Good consignment for the flouncy, cutesy crowd. Okay prices.',
		position: { x: 240, y: 85 },
		gallery: [],
		purchases: []
	},
	{
		slug: 'buffalo-exchange-davis',
		name: 'Buffalo Exchange',
		neighborhood: 'Somerville (Davis)',
		price: {
			text: '$10-80+',
			range: [1, 2]
		},
		type: {
			consignment: false,
			vintage: false,
			thrift: true,
			retail: false
		},
		description:
			'Curated thrift chain. The better of the two in Boston. Bigger, less picked over, still hectic.',
		position: { x: 270, y: 90 },
		gallery: [],
		purchases: []
	},
	{
		slug: 'drinkwaters',
		name: 'Drinkwaters',
		neighborhood: 'Cambridge (Porter)',
		price: {
			text: '$100-500+',
			range: [2, 2]
		},
		type: {
			consignment: false,
			vintage: false,
			thrift: false,
			retail: true
		},
		description: 'Retail classic menswear, some weirder stuff, think Engineered Garments.',
		position: { x: 255, y: 115 },
		gallery: [
			{
				file: 'store.jpg',
				alt: 'A bearded man styling a mannequin in a brightly lit store, with a large table covered in neckties and a wall of jackets in the background.',
				caption: 'The store’s owner, Gary Drinkwater, styling a mannequin.'
			}
		],
		purchases: []
	},
	{
		slug: '2nd-street-harvard',
		name: '2nd STREET',
		neighborhood: 'Cambridge (Harvard)',
		price: {
			text: '$10-200+',
			range: [1, 2]
		},
		type: {
			consignment: true,
			vintage: true,
			thrift: true,
			retail: false
		},
		description:
			'Curated thrift and designer chain. Fairly large, decent chance for designer steals (no space on walls), and good mass-market selection.',
		position: { x: 280, y: 190 },
		gallery: [],
		purchases: [
			{
				file: 'balenciaga-derbies.webp',
				alt: 'A pair of black leather Balenciaga Trooper derbies with a tractor sole and exaggerated square toe.',
				caption: 'A pair of Balenciaga Trooper derbies, purchased for $230.'
			},
			{
				file: 'telfar-sweater.webp',
				alt: 'A cream-colored cable-knit Telfar sweater with "TELFAR 2005" printed in large red letters across the chest.',
				caption: 'A Telfar sweater, purchased for $50.'
			},
			{
				file: 'unbranded-shirt.webp',
				alt: 'A black button-up shirt with a straight hem and a hidden zipper under the middle three buttons.',
				caption: 'An unbranded button-up shirt, purchased for $10.'
			}
		]
	},
	{
		slug: 'mayfly',
		name: 'Mayfly',
		neighborhood: 'Cambridge (Harvard)',
		price: {
			text: '$20-100+',
			range: [1, 2]
		},
		type: {
			consignment: false,
			vintage: false,
			thrift: false,
			retail: true
		},
		description:
			'All independent makers, mostly stuff I didn’t care for. Stop by after going to Newbury Comics.',
		position: { x: 290, y: 195 },
		gallery: [],
		purchases: []
	},
	{
		slug: 'fragile-state',
		name: 'Fragile State',
		neighborhood: 'Cambridge (Harvard)',
		price: {
			text: '$40-300+',
			range: [1, 2]
		},
		type: {
			consignment: false,
			vintage: true,
			thrift: false,
			retail: false
		},
		description: 'Very small, very curated, fairly pricy vintage menswear.',
		position: { x: 280, y: 205 },
		gallery: [],
		purchases: []
	},
	{
		slug: 'friends-and-family',
		name: 'friends + family (1073 Mass Ave)',
		neighborhood: 'Cambridge (Central)',
		price: {
			text: '$50-200+',
			range: [1, 2]
		},
		type: {
			consignment: true,
			vintage: true,
			thrift: false,
			retail: false
		},
		description:
			'Basically a storefront for Depop resellers. Some good finds, very egregious pricing. Elanda and Female Hysteria make it worth it.',
		position: { x: 360, y: 250 },
		gallery: [
			{
				file: 'store.jpeg',
				alt: 'A brightly lit white store with exposed piping, containing circular and straight racks of eclectic clothing. There are customers browsing the racks.',
				caption:
					'friends + family (renamed 1073 Mass Ave) sits in a beautiful minimalist space, with a few smaller side rooms housing individual vendors.'
			}
		],
		purchases: []
	},
	{
		slug: 'retrospect-central',
		name: 'Retrospect',
		neighborhood: 'Cambridge (Central)',
		price: {
			text: '$20-100+',
			range: [1, 2]
		},
		type: {
			consignment: false,
			vintage: true,
			thrift: false,
			retail: false
		},
		description:
			'Small and poorly priced vintage. No idea why people like this place. Has a pool table and is open unusually late, though.',
		position: { x: 390, y: 270 },
		gallery: [],
		purchases: []
  },
  {
		slug: 'boomerangs-central',
		name: 'Boomerangs',
		neighborhood: 'Cambridge (Central)',
		price: {
			text: '$5-20+',
			range: [0, 1]
		},
		type: {
			consignment: false,
			vintage: false,
			thrift: true,
			retail: false
		},
		description: 'True thrift prices with the curation of something much more expensive, and doing good for the community. Nearly made the main lists; only downside is a small selection.',
		position: { x: 430, y: 280 },
    gallery: [{
      file: "store.jpg",
      alt: "A large room with a brick wall reading 'EMPOWERING YOUTH TO TAKE CHARGE OF THEIR LIVES'. There are racks of clothing stacked along the walls, with a small display of framed art and vinyl in the center. There are many people browsing the racks.",
      caption: "Despite having a small clothing selection, Boomerangs also offers secondhand vinyl, art, books, and furniture, with similarly good curation."
		}],
		purchases: []
	},
	{
		slug: 'goodwill-central',
		name: 'Goodwill',
		neighborhood: 'Cambridge (Central)',
		price: {
			text: '$5-20+',
			range: [0, 1]
		},
		type: {
			consignment: false,
			vintage: false,
			thrift: true,
			retail: false
		},
		description: 'Small and bad thrift selection. Go only if you’re hitting others in the area.',
		position: { x: 430, y: 290 },
		gallery: [],
		purchases: []
	},
	{
		slug: 'found-boston',
		name: 'FOUND Boston',
		neighborhood: 'Cambridge (Central)',
		price: {
			text: '$30-200+',
			range: [1, 2]
		},
		type: {
			consignment: true,
			vintage: true,
			thrift: false,
			retail: false
		},
		description:
			'Small, curated, typically pricy vintage. It’s fine. Much prefer the events and vendor markets they run.',
		position: { x: 450, y: 290 },
		gallery: [],
		purchases: []
	},
	{
		slug: 'retrospect-north-end',
		name: 'Retrospect',
		neighborhood: 'North End',
		price: {
			text: '$20-100+',
			range: [1, 2]
		},
		type: {
			consignment: false,
			vintage: true,
			thrift: false,
			retail: false
		},
		description: 'Better than the Central location, but still just okay vintage.',
		position: { x: 660, y: 310 },
		gallery: [
			{
				file: 'store.jpeg',
				alt: 'A storefront with large windows containing Victorian-like mannequin and furniture displays. There are racks of clothing along the walls and in the center of the room.',
				caption:
					'Retrospect’s North End location benefits greatly from denser racks and fairer pricing.'
			}
		],
		purchases: []
	},
	{
		slug: 'new-england-thrift',
		name: 'New England Thrift',
		neighborhood: 'North End',
		price: {
			text: '$5-30+',
			range: [0, 1]
		},
		type: {
			consignment: false,
			vintage: false,
			thrift: true,
			retail: false
		},
		description:
			'Small thrift store. Fine prices, very poor selection. Go if you’re into Lululemon, stay away otherwise.',
		position: { x: 660, y: 320 },
		gallery: [],
		purchases: []
	},
	{
		slug: 'covet',
		name: 'Covet',
		neighborhood: 'Beacon Hill',
		price: {
			text: '$50-500+',
			range: [1, 2]
		},
		type: {
			consignment: true,
			vintage: false,
			thrift: false,
			retail: false
		},
		description: 'Pricy consignment with poor brand selection. Occasionally good finds.',
		position: { x: 603, y: 328 },
		gallery: [],
		purchases: []
	},
	{
		slug: 'december-thieves',
		name: 'December Thieves',
		neighborhood: 'Beacon Hill',
		price: {
			text: '$100-500+',
			range: [2, 2]
		},
		type: {
			consignment: false,
			vintage: false,
			thrift: false,
			retail: true
		},
		description:
			'Good darkwear boutique with entirely independent designers. Great window shopping.',
		position: { x: 600, y: 325 },
		gallery: [
			{
				file: 'display.jpg',
				alt: 'A mannequin dressed in a gothic top, sheer black overlay, and a thin scarf covered in text. Behind the mannequin sit two small racks of greyscale-colored clothing, with a large aerial sculpture above.',
				caption:
					'December Thieves’ moody styling stands out immediately, with more approachable pricing than others like it in the city.'
			}
		],
		purchases: []
  },
  {
		slug: 'concepts',
		name: 'Concepts',
		neighborhood: 'Back Bay (Newbury)',
		price: {
			text: '$100-1000+',
			range: [2, 3]
		},
		type: {
			consignment: false,
			vintage: false,
			thrift: false,
			retail: true
		},
		description:
			'Menswear retailer loosely centered around sneakers and designer streetwear. Another example of the Boston trend of good brand selection, but poor curation.',
		position: { x: 590, y: 380 },
		gallery: [],
		purchases: []
	},
  {
		slug: 'y2-house',
		name: 'Y2 HOUSE',
		neighborhood: 'Back Bay (Newbury)',
		price: {
			text: '$100-1000+',
			range: [2, 3]
		},
		type: {
			consignment: false,
			vintage: false,
			thrift: false,
			retail: true
		},
		description:
			'A retailer stocking clean, uninteresting clothing from a set of brands not typically known for their minimalism: MM6, Vivienne Westwood, Diesel, etc. Shockingly good Guidi selection.',
		position: { x: 560, y: 395 },
		gallery: [],
		purchases: []
	},
	{
		slug: 'retelle',
		name: 'Retelle',
		neighborhood: 'Back Bay (Newbury)',
		price: {
			text: '$50-500+',
			range: [1, 2]
		},
		type: {
			consignment: true,
			vintage: false,
			thrift: false,
			retail: false
		},
		description: 'Boring consignment for not great prices.',
		position: { x: 540, y: 405 },
		gallery: [],
		purchases: []
	},
	{
		slug: '2nd-street-coolidge-corner',
		name: '2nd STREET',
		neighborhood: 'Brookline (Coolidge Corner)',
		price: {
			text: '$10-200+',
			range: [1, 2]
		},
		type: {
			consignment: true,
			vintage: true,
			thrift: true,
			retail: false
		},
		description:
			'Curated thrift and designer chain. Messy, pretty bad designer selection, and just okay for mass-market.',
		position: { x: 300, y: 485 },
		gallery: [],
		purchases: [
			{
				file: 'eytys-derbies.webp',
				alt: 'A pair of black pleather Eytys derbies with a textured, extruded sole.',
				caption: 'A pair of Eytys derbies, purchased for $24.'
			}
		]
	},
	{
		slug: 'buffalo-exchange-coolidge-corner',
		name: 'Buffalo Exchange',
		neighborhood: 'Brookline (Coolidge Corner)',
		price: {
			text: '$10-80+',
			range: [1, 1]
		},
		type: {
			consignment: false,
			vintage: false,
			thrift: true,
			retail: false
		},
		description:
			'Curated thrift chain. Gets picked over in a nanosecond and the employees will spit on you.',
		position: { x: 295, y: 485 },
		gallery: [],
		purchases: []
	},
	{
		slug: 'raspberry-beret-allston',
		name: 'Raspberry Beret',
		neighborhood: 'Allston',
		price: {
			text: '$20-100+',
			range: [1, 2]
		},
		type: {
			consignment: true,
			vintage: true,
			thrift: false,
			retail: false
		},
		description:
			'Not much real consignment here, mostly overpriced vintage and secondhand contemporary. Much prefer the one in Davis.',
		position: { x: 240, y: 410 },
		gallery: [],
		purchases: []
	},
	{
		slug: 'vivant-vintage',
		name: 'Vivant Vintage',
		neighborhood: 'Allston',
		price: {
			text: '$30-200+',
			range: [1, 2]
		},
		type: {
			consignment: false,
			vintage: true,
			thrift: false,
			retail: false
		},
		description:
			'Huge, iconic, and poorly priced. It’s well-known for a reason, but don’t expect steals.',
		position: { x: 210, y: 405 },
		gallery: [],
		purchases: []
	},
	{
		slug: 'the-realreal',
		name: 'TheRealReal',
		neighborhood: 'Chestnut Hill',
		price: {
			text: '$100-1000+',
			range: [2, 3]
		},
		type: {
			consignment: true,
			vintage: false,
			thrift: false,
			retail: false
		},
		description:
			'Mostly designer-slop with a few okay things here and there. Bring your mom here, I don’t know.',
		position: { x: 50, y: 675 },
		gallery: [],
		purchases: []
	},
	{
		slug: 'goodwill-jamaica-plain',
		name: 'Goodwill',
		neighborhood: 'Jamaica Plain',
		price: {
			text: '$5-20+',
			range: [0, 1]
		},
		type: {
			consignment: false,
			vintage: false,
			thrift: true,
			retail: false
		},
		description: 'On the larger side and well-organized. Worth going to.',
		position: { x: 325, y: 670 },
		gallery: [],
		purchases: []
	},
	{
		slug: 'urban-renewals',
		name: 'Urban Renewals',
		neighborhood: 'Roslindale',
		price: {
			text: '$3-20+',
			range: [0, 1]
		},
		type: {
			consignment: false,
			vintage: false,
			thrift: true,
			retail: false
		},
		description:
			'Huge, well-priced, but mostly low-quality thrift. Be ready to sort through a lot; clothes are sorted by color rather than size.',
		gallery: [
			{
				file: 'store.jpg',
				alt: 'A large, brightly lit thrift store with many racks of clothing, sorted by color.',
				caption: 'It’s difficult to describe how unusual of a sensory experience Urban Renewals is.'
			}
		],
		purchases: [
			{
				file: 'vintage-windbreaker.webp',
				alt: 'A vintage navy nylon windbreaker with white piping, a zipper front, and elastic cuffs and hem.',
				caption: 'A vintage windbreaker, purchased for $3.'
			}
		]
	}
];

const photo = (name, group, width, height, focus, alt, small = false) => {
  const path = 'images/' + name + '.webp'
  return {
    path, group, width, height, focus, alt, available: true,
    responsive: small ? [{ path: 'images/' + name + '-small.webp', width: 600 }, { path, width }] : undefined,
  }
}

export const photos = {
  hero: {
    ...photo('couple/hero-desktop', 1, 1920, 1280, '52% 56%', ['គូស្វាមីភរិយាឈរចន្លោះសសរប្រាសាទអង្គរវត្ត', 'The couple between the pillars of Angkor Wat']),
    mobile: 'images/couple/hero-mobile.webp',
    mobileFocus: '50% 57%',
    responsive: [
      { path: 'images/couple/hero-medium.webp', width: 1280 },
      { path: 'images/couple/hero-desktop.webp', width: 1920 },
    ],
  },
  formal: photo('traditional/angkor-01', 1, 1000, 1499, '50% 60%', ['គូស្វាមីភរិយាក្នុងសម្លៀកបំពាក់ខ្មែរនៅអង្គរវត្ត', 'The couple in golden Khmer attire by the water at Angkor Wat'], true),
  groom: photo('couple/groom', 1, 850, 1275, '50% 43%', ['កូនកំលោះក្នុងសម្លៀកបំពាក់ប្រពៃណីខ្មែរ', 'Kimhong in traditional Khmer attire at Angkor Wat']),
  bride: photo('couple/bride', 1, 850, 1275, '53% 50%', ['កូនក្រមុំកាន់ឆ័ត្រក្នុងសម្លៀកបំពាក់ប្រពៃណីខ្មែរ', 'Seavmey with a parasol in traditional Khmer attire at Angkor Wat']),
  rings: photo('traditional/ring-detail', 1, 1600, 1067, '57% 50%', ['ដៃគូស្វាមីភរិយាជាមួយចិញ្ចៀនមង្គលការ', 'A close-up of the couple’s hands and wedding rings'], true),
  garden: photo('romantic/garden-01', 2, 1134, 1700, '55% 67%', ['គូស្វាមីភរិយាឈរទល់មុខគ្នានៅក្នុងសួន', 'The couple facing each other in the garden'], true),
  tree: photo('romantic/garden-02', 2, 1000, 1499, '48% 76%', ['គូស្វាមីភរិយាក្រោមដើមឈើធំ', 'The couple beneath a large tree on the lawn'], true),
  lake: photo('romantic/lake-01', 2, 1500, 1000, '48% 56%', ['គូស្វាមីភរិយាដើរនៅមាត់បឹង', 'The couple walking beside the lake'], true),
  closing: photo('romantic/lake-02', 2, 1680, 1121, '53% 54%', ['កូនកំលោះថើបដៃកូនក្រមុំនៅមាត់បឹង', 'Kimhong kisses Seavmey’s hand beside the lake'], true),
  boat: photo('lifestyle/boat-01', 3, 1450, 967, '57% 57%', ['គូស្វាមីភរិយាស្លៀកពាក់ពណ៌ខៀវនៅលើទូក', 'The couple wearing turquoise Khmer attire on a boat'], true),
  templePortrait: photo('lifestyle/temple-portrait', 3, 1050, 1575, '50% 59%', ['គូស្វាមីភរិយាស្លៀកពាក់ពណ៌ខៀវនៅប្រាសាទថ្ម', 'The couple wearing turquoise attire at a stone temple'], true),
}

export const gallery = [
  ...['formal', 'tree', 'boat', 'lake', 'templePortrait', 'garden', 'rings', 'closing'].map(key => photos[key]),
  photo('traditional/angkor-parasol', 1, 1134, 1700, '50% 50%', ['គូស្វាមីភរិយាឈរក្រោមឆ័ត្រនៅអង្គរវត្ត', 'The couple beneath a parasol at Angkor Wat'], true),
  photo('lifestyle/boat-on-water', 3, 1700, 1134, '50% 50%', ['គូស្វាមីភរិយាអង្គុយលើទូកលើផ្ទៃទឹក', 'The couple seated on a boat on the water'], true),
  photo('lifestyle/boat-portrait', 3, 1134, 1700, '50% 50%', ['គូស្វាមីភរិយាពាក់វ៉ែនតាខ្មៅនៅលើទូក', 'The couple wearing sunglasses on the boat'], true),
  photo('lifestyle/turquoise-portrait', 3, 1134, 1700, '50% 50%', ['គូស្វាមីភរិយាកាន់ដៃគ្នាក្នុងសម្លៀកបំពាក់ពណ៌ខៀវ', 'The couple holding hands in turquoise attire'], true),
  photo('romantic/garden-walk', 2, 1134, 1700, '50% 50%', ['គូស្វាមីភរិយាកាន់ដៃគ្នាដើរក្នុងសួន', 'The couple walking hand in hand through the garden'], true),
  photo('romantic/bride-on-lawn', 2, 1134, 1700, '50% 50%', ['កូនក្រមុំកាន់បាច់ផ្កានៅលើវាលស្មៅ', 'The bride holding a bouquet on the lawn'], true),
  photo('romantic/bouquet-portrait', 2, 1134, 1700, '50% 50%', ['គូស្វាមីភរិយាជាមួយបាច់ផ្កាពណ៌ស', 'The couple posing with a white bouquet'], true),
  photo('romantic/bride-and-veil', 2, 1134, 1700, '50% 50%', ['កូនក្រមុំជាមួយស្បៃវែងនៅក្នុងសួន', 'The bride with a long veil in the garden'], true),
  photo('romantic/groom-by-water', 2, 1134, 1700, '50% 50%', ['កូនកំលោះក្នុងឈុតខ្មៅឈរនៅមាត់ទឹក', 'The groom in a black suit beside the water'], true),
  photo('traditional/angkor-facing', 1, 1700, 1134, '50% 50%', ['គូស្វាមីភរិយាមើលគ្នានៅមុខប្រាសាទ', 'The couple looking at each other in front of the temple'], true),
  photo('traditional/parasol-portrait', 1, 1700, 1133, '50% 50%', ['គូស្វាមីភរិយាក្នុងឈុតពណ៌មាសជាមួយឆ័ត្រ', 'The couple in gold attire with a parasol'], true),
  photo('traditional/angkor-lawn', 1, 1134, 1700, '50% 50%', ['គូស្វាមីភរិយាឈរលើវាលស្មៅជាមួយឆ័ត្រ', 'The couple standing on the lawn with a parasol'], true),
  photo('traditional/angkor-towers', 1, 1134, 1700, '50% 50%', ['គូស្វាមីភរិយានៅពីមុខកំពូលប្រាសាទអង្គរវត្ត', 'The couple in front of the towers of Angkor Wat'], true),
  photo('lifestyle/boat-sunglasses', 3, 1134, 1700, '50% 50%', ['គូស្វាមីភរិយាក្នុងឈុតពណ៌ខៀវពាក់វ៉ែនតាខ្មៅលើទូក', 'The couple in turquoise attire and sunglasses aboard the boat'], true),
  photo('traditional/angkor-walk', 1, 1134, 1700, '50% 50%', ['គូស្វាមីភរិយាដើរក្រោមឆ័ត្រនៅអង្គរវត្ត', 'The couple walking with a parasol at Angkor Wat'], true),
  photo('romantic/palm-garden', 2, 1134, 1700, '50% 50%', ['គូស្វាមីភរិយាឈរទល់មុខគ្នាក្បែរដើមត្នោត', 'The couple facing each other near the palms'], true),
  photo('romantic/sunset-embrace', 2, 1133, 1700, '50% 50%', ['គូស្វាមីភរិយាឱបគ្នាក្រោមពន្លឺថ្ងៃលិច', 'The couple embracing in the evening light'], true),
  photo('traditional/angkor-reflection', 1, 1700, 1133, '50% 50%', ['គូស្វាមីភរិយានៅមាត់ស្រះមុខអង្គរវត្ត', 'The couple beside the reflecting pool at Angkor Wat'], true),
  photo('romantic/lawn-walk', 2, 1700, 1133, '50% 50%', ['គូស្វាមីភរិយាដើរកាត់វាលស្មៅ', 'The couple walking across the lawn'], true),
  photo('lifestyle/sunset-walk', 3, 1133, 1700, '50% 50%', ['គូស្វាមីភរិយាពាក់វ៉ែនតាខ្មៅដើរក្រោមពន្លឺថ្ងៃលិច', 'The couple walking in sunglasses at sunset'], true),
  photo('lifestyle/sunset-bouquet', 3, 1134, 1700, '50% 50%', ['គូស្វាមីភរិយាជាមួយបាច់ផ្កាក្រោមពន្លឺថ្ងៃលិច', 'The couple with a bouquet in the sunset light'], true),
  photo('lifestyle/lawn-portrait', 3, 1133, 1700, '50% 50%', ['គូស្វាមីភរិយាពាក់វ៉ែនតាខ្មៅឈរលើវាលស្មៅ', 'The couple in sunglasses posing on the lawn'], true),
  photo('traditional/angkor-couple', 1, 1134, 1700, '50% 50%', ['គូស្វាមីភរិយាកាន់ដៃគ្នានៅអង្គរវត្ត', 'The couple holding hands at Angkor Wat'], true),
]
export const assets = {
  crest: '', // images/logo/wedding-logo.svg
  music: '', // music/wedding.mp3
}

export const assetUrl = (path) => import.meta.env.BASE_URL + path

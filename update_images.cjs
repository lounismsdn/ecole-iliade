const fs = require('fs');
const path = require('path');

const mappings = [
  { from: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=600', to: '/1.jpg' },
  { from: 'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&q=80&w=600', to: '/2.jpg' },
  { from: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=600', to: '/3.jpg' },
  { from: 'https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?auto=format&fit=crop&q=80&w=600', to: '/4.jpg' },
  { from: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=600', to: '/11.jpg' },
  { from: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600', to: '/22.jpg' },
  { from: 'https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&q=80&w=600', to: '/33.jpg' },
  { from: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600', to: '/44.jpg' },
  { from: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=600', to: '/A.jpg' },
  { from: 'https://images.unsplash.com/photo-1590402421685-791cb55749a5?auto=format&fit=crop&q=80&w=600', to: '/B.jpg' },
  { from: 'https://images.unsplash.com/photo-1535141192574-5d4897c13636?auto=format&fit=crop&q=80&w=600', to: '/C.jpg' },
  { from: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=600', to: '/AA.jpg' },
  { from: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=600', to: '/BB.jpg' },
  { from: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=600', to: '/AAA.jpg' },
  { from: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=600', to: '/BBB.jpg' },
  { from: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=600', to: '/CCC.jpg' },
  { from: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150', to: '/AAAA.jpg' },
  { from: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150', to: '/BBBB.jpg' },
  { from: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150', to: '/CCCC.jpg' },
  
  // HomeView specific slides & avatars
  { from: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=600', to: '/2.jpg' },
  { from: 'https://images.unsplash.com/photo-1560624052-449f5ddf0c31?auto=format&fit=crop&q=80&w=600', to: '/3.jpg' },
  { from: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=600', to: '/4.jpg' },
  { from: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100', to: '/BBBB.jpg' },
  { from: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=100', to: '/AAAA.jpg' },
  
  // AboutView specific
  { from: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?auto=format&fit=crop&q=80&w=600', to: '/AAA.jpg' }
];

const files = [
  'src/data.ts',
  'src/components/HomeView.tsx',
  'src/components/AboutView.tsx'
];

files.forEach(file => {
  const filePath = path.join(__dirname, file);
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    let replacedCount = 0;
    
    mappings.forEach(m => {
      // Escape special characters for RegExp
      const escapedFrom = m.from.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
      const regex = new RegExp(escapedFrom, 'g');
      if (regex.test(content)) {
        content = content.replace(regex, m.to);
        replacedCount++;
      }
    });
    
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${file}: replaced ${replacedCount} image URL(s).`);
  } else {
    console.log(`File not found: ${file}`);
  }
});

import { Aspect, AspectStatus } from './types';

export const BRANCH_OPTIONS = [
    'Branch Metro Hadimulyo Barat',
    'Branch Bandar Lampung Tanjung Senang',
    'Branch Lampung Tengah Bandar Jaya',
    'Branch Lampung Selatan Kalianda',
    'Branch Bandar Lampung Rawa Laut',
    'Branch Bandar Lampung Rajabasa',
    'Branch Mesuji Umbulan Tedunggeram',
    'Branch Bandar Bandar Lampung Campang Raya',
    'Branch Tulang Bawang Barat Banjar Agung',
    'Branch Tulang Bawang Barat Menggala',
    'Branch Jambi Kenali Asam Bawah',
    'Branch Jambi Kenali Besar',
    'Branch Jambi Thehok',
    'Branch Bengkulu Jembatan Kecil',
    'Branch Muaro Jambi Sengeti',
    'Branch Tanjung Jabung Barat Kuala Tungkal',
    'Branch Tanjung Jabung Barat Merlung',
    'Branch Banyuasin Pangkalan Balai',
    'Branch Banyuasin Betung',
    'Branch Banyuasin Sungsang',
    'Branch Bangka Sungai Liat',
    'Branch Bangka Barat Kelapa',
    'Branch Bangka Barat Muntok',
    'Branch Musi Banyausin Bayung Lecir',
    'Branch Musi Banyuasin Pangkalan Gresik',
    'Branch Musi Banyuasin Sungai Lilin',
    'Branch Ogan Komering Ilir Kayu Agung',
    'Branch Ogan Komering Ilir Tugu Mulyo',
    'Branch Palembang 8 Ulu',
    'Branch Palembang Kalidoni',
    'Branch Palembang Karya Jaya',
    'Branch Palembang Sekip Jaya',
    'Branch Palembang Sukamaju',
    'Branch Palembang Sukodadi',
    'Branch Pangkal Pinang Batin Tikal'
];

export const VISITOR_OPTIONS = [
    'Dedi Riyanto', 'Made Marsha Bayu Kresna', 'Piscesco Heyziputra',
    'Chandri Apriasma Putra', 'Tommy Setiawan', 'Muhammad Harriansyah',
    'Boby Kertapati', 'Danang Miftaqur Anam', 'Adam Harahap',
    'Faisal Anggara', 'Novianto', 'Adi Febriansyah', 'Gerry Boy',
    'Bayu Prakoso', 'Nuke Utami', 'Muhammad Okyaki', 'Nurul Hakim',
    'Bima Saputro', 'Yoga', 'Muhammad Bangga Pribadi', 'Muhammad Tasil'
];

export const INITIAL_ASPECTS: Aspect[] = [
    { 
        id: 'branchCondition', 
        title: 'Branch Condition', 
        status: AspectStatus.UNSELECTED, 
        description: '',
        placeholder: 'e.g., Wallpaper peeling, AC not working, dirty floor...' 
    },
    { 
        id: 'sop', 
        title: 'S.O.P Adherence', 
        status: AspectStatus.UNSELECTED, 
        description: '',
        placeholder: 'e.g., Team late, no uniform, greeting procedure missed...' 
    },
    { 
        id: 'salesKnowledge', 
        title: 'Product Knowledge', 
        status: AspectStatus.UNSELECTED, 
        description: '',
        placeholder: 'e.g., Team unsure about new promo packages...' 
    },
    { 
        id: 'atl', 
        title: 'Branding / ATL', 
        status: AspectStatus.UNSELECTED, 
        description: '',
        placeholder: 'e.g., Banner missing on main road, sticker faded...' 
    },
];
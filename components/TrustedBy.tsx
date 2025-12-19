import React from 'react';

// Comprehensive list of brands based on user input
const BRANDS = [
  // Infrastructure & Power
  { name: "Hero MotoCorp", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/Hero_MotoCorp_Logo.svg/2560px-Hero_MotoCorp_Logo.svg.png" },
  { name: "Lohia Group", src: "https://lohiagroup.com/wp-content/uploads/2019/09/Lohia-Corp-Logo.png" },
  { name: "TPSODL", src: "https://mma.prnewswire.com/media/1632737/TPSODL_Logo.jpg" },
  { name: "ONDC", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/ONDC_Official_Logo.svg/1200px-ONDC_Official_Logo.svg.png" },
  { name: "Delhi Metro", src: "https://upload.wikimedia.org/wikipedia/en/thumb/3/33/Delhi_Metro_logo.svg/1200px-Delhi_Metro_logo.svg.png" },
  { name: "BSES", src: "https://upload.wikimedia.org/wikipedia/en/thumb/3/37/BSES_Yamuna_Power_Limited_Logo.svg/1200px-BSES_Yamuna_Power_Limited_Logo.svg.png" },
  { name: "Mumbai Metro", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Mumbai_Metro_Logo.svg/1200px-Mumbai_Metro_Logo.svg.png" },
  { name: "Namma Metro", src: "https://upload.wikimedia.org/wikipedia/en/thumb/c/c5/Bangalore_Metro_Rail_Corporation_Limited_Logo.svg/1200px-Bangalore_Metro_Rail_Corporation_Limited_Logo.svg.png" },
  { name: "Indus Towers", src: "https://upload.wikimedia.org/wikipedia/en/thumb/3/33/Indus_Towers_logo.svg/1200px-Indus_Towers_logo.svg.png" },
  { name: "TPWODL", src: "https://tpwodl.com/images/logo.png" },
  { name: "Five Global Holdings", src: "https://fiveglobalholdings.com/wp-content/uploads/2021/01/Five-Global-Holdings-Logo.png" },
  { name: "Tata Power", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Tata_Power_Logo.svg/2560px-Tata_Power_Logo.svg.png" },
  
  // Corporate & Industry
  { name: "Times Group", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/The_Times_Group_logo.svg/1200px-The_Times_Group_logo.svg.png" },
  { name: "Pon Pure Chemicals", src: "https://pure-chemicals.com/wp-content/uploads/2021/06/Pon-Pure-Chemicals-Logo.png" },
  { name: "Emcure", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Emcure_Pharmaceuticals_Logo.svg/2560px-Emcure_Pharmaceuticals_Logo.svg.png" },
  { name: "EPACK Durable", src: "https://epackdurable.com/wp-content/uploads/2023/08/Epack-Durable-Logo.png" },
  { name: "Aknamed", src: "https://aknamed.com/wp-content/uploads/2020/01/Aknamed-Logo.png" },
  { name: "Maha Mumbai Metro", src: "https://mmrcl.com/sites/all/themes/mmrcl/logo.png" },
  { name: "Akums", src: "https://www.akums.in/assets/img/logo.png" },
  { name: "MMRC", src: "https://mmrcl.com/sites/all/themes/mmrcl/logo.png" },
  
  // Service & Retail
  { name: "Oberoi Hotels", src: "https://upload.wikimedia.org/wikipedia/en/thumb/5/53/Oberoi_Hotels_%26_Resorts_logo.svg/1200px-Oberoi_Hotels_%26_Resorts_logo.svg.png" },
  { name: "AuthBridge", src: "https://www.authbridge.com/wp-content/uploads/2021/08/AuthBridge-Logo.png" },
  { name: "Cosmo Films", src: "https://mma.prnewswire.com/media/1483863/Cosmo_Films_Logo.jpg" },
  { name: "Mankind", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Mankind_Pharma_Logo.svg/2560px-Mankind_Pharma_Logo.svg.png" },
  { name: "RSPL", src: "https://www.rsplgroup.com/images/logo.png" },
  { name: "Tata Power DDL", src: "https://www.tatapower-ddl.com/images/logo.png" },
  { name: "Adani Electricity", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Adani_Group_logo.svg/2560px-Adani_Group_logo.svg.png" },
  { name: "Luminous", src: "https://seeklogo.com/images/L/luminous-logo-E8E4870533-seeklogo.com.png" },
  { name: "CureBay", src: "https://mma.prnewswire.com/media/1966059/CureBay_Logo.jpg" },
  
  // Finance & Global
  { name: "De Beers", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/De_Beers_logo.svg/2560px-De_Beers_logo.svg.png" },
  { name: "Manappuram Finance", src: "https://upload.wikimedia.org/wikipedia/en/thumb/d/d4/Manappuram_Finance_Logo.svg/1200px-Manappuram_Finance_Logo.svg.png" },
  { name: "Mahindra Home Finance", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Mahindra_Group_logo.svg/2560px-Mahindra_Group_logo.svg.png" },
  { name: "IFB", src: "https://upload.wikimedia.org/wikipedia/en/thumb/3/3a/IFB_Industries_Logo.svg/1200px-IFB_Industries_Logo.svg.png" },
  { name: "Ashida", src: "https://www.ashidaelectronics.com/images/logo.png" },
  { name: "Shahi Exports", src: "https://mma.prnewswire.com/media/1435887/Shahi_Exports_Logo.jpg" },
  { name: "Somany Impresa", src: "https://somanyimpresa.com/wp-content/uploads/2022/07/Somany-Impresa-Logo.png" },
  { name: "Summit Digitel", src: "https://mma.prnewswire.com/media/1335327/Summit_Digitel_Logo.jpg" },
  { name: "KPMG", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/KPMG_logo.svg/1200px-KPMG_logo.svg.png" },
  { name: "Grant Thornton", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Grant_Thornton_Logo.svg/2560px-Grant_Thornton_Logo.svg.png" },
  { name: "Rockman", src: "https://www.rockman.in/wp-content/uploads/2022/11/Rockman-Logo.png" },
  { name: "EY", src: "https://upload.wikimedia.org/wikipedia/commons/3/34/EY_logo_2019.svg" },
  { name: "Mahindra Business Solutions", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Mahindra_Group_logo.svg/2560px-Mahindra_Group_logo.svg.png" },
  { name: "Bajaj", src: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Bajaj_Group_logo.svg/1200px-Bajaj_Group_logo.svg.png" },
  { name: "Indoco", src: "https://www.indoco.com/images/logo.png" }
];

export const TrustedBy: React.FC = () => {
  return (
    <div className="w-full relative z-20 py-24 bg-white border-y border-slate-100">
      <div className="container mx-auto px-8 mb-16">
        <p className="text-sm lg:text-base font-bold tracking-[0.3em] uppercase text-slate-500 text-center">
            Innovative Brands That Trust Us
        </p>
      </div>
      
      <div className="container mx-auto px-4 lg:px-16">
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-16">
           {BRANDS.map((brand, i) => (
             <BrandItem key={`${brand.name}-${i}`} brand={brand} />
           ))}
        </div>
      </div>
    </div>
  );
};

const BrandItem: React.FC<{ brand: { name: string, src: string } }> = ({ brand }) => {
    return (
        <div 
            className="flex items-center justify-center w-[130px] sm:w-[150px] md:w-[170px] h-[70px] transition-all duration-300 group relative"
            title={brand.name}
        >
            <img 
                src={brand.src}
                alt={brand.name}
                referrerPolicy="no-referrer"
                className="max-h-full max-w-full object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 hover:scale-110 transition-all duration-500 ease-out mix-blend-multiply"
                onError={(e) => {
                    const img = e.currentTarget;
                    const parent = img.parentElement;
                    if (parent) {
                        img.style.display = 'none';
                        const textNode = document.createElement('span');
                        textNode.innerText = brand.name;
                        textNode.className = "text-xs font-bold text-slate-400 uppercase tracking-tight text-center leading-tight";
                        parent.appendChild(textNode);
                    }
                }}
            />
        </div>
    );
};
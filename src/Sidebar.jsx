import './App.css';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {  FaChevronDown, FaChevronUp, 
FaCar,
  FaHome,
  FaMobileAlt,
  FaTv,
  FaCouch,
  FaTshirt,
   FaBriefcase,
   FaBook,
  FaBaby,
  FaTools,
  FaDog,
  FaFootballBall,
  FaUtensils,
FaFileAlt,
FaBath,
FaScrewdriver,
 } from "react-icons/fa";


const Sidebar = () => {
    const [ selected, setSelected ] = useState(null);
    const [ expanded, setExpanded ] = useState(false);
    const [ showAll, setShowALL ] = useState(false);


    const limit = 4;

  const categories = [
    { name: "Vehicles", 
      icon: <FaCar />,
      sub: ["Cars", "Bikes", "Trucks", "Vehicle Parts and Accessories", "Motorcycles & Scooters", "Buses & Microbuses", "Construction & Heavy Machinery", "Watercraft & Boats", "Car services"] },
    
      { name: "Property", 
        icon: <FaHome />,
      sub: ["New Builds", "Houses & Apartments For Rent", "Houses & Apartments For Sale", "Short Let", "Land & Plots For Rent", "Land & Plots For Sale", "Event Centres, Venues & Workstations", "Commercial Property For Rent", "Commercial Property For Sale"] },
    
      { name: "Phones & Tablets", 
        icon: <FaMobileAlt />,
      sub: ["Mobile Phones", "Accessories For Phones & Tablets", "Smart Watches", "Tablets", "Headphones"] },
    
      { name: "Electronics", 
        icon: <FaTv />,
      sub: ["TV & Video Equipment", "Laptops & Computers", "Video Game Consoles", "Audio & music Equipment", "Headphones", "Photo & Video Cameras", "Security & Surveillance", "Networking Products", "Printers & Scanners", "Computer Monitors", "Computer Hardware", "Computer Accessories", "Accessories & Supplies for Electronics", "Video Games", "Software"] },
    
      { name: "Home, Furniture & Appliances", 
        icon: <FaCouch />,
      sub: ["Furniture", "Lighting", "Storage & Organization", "Home Appliances", "Kitchen Appliances", "Kitchen & Cookware", "Household Chemicals", "Garden Supplies"] },
    
      { name: "Fashion", 
        icon: <FaTshirt />,
      sub: ["Women's Fashion", "Men's Fashion", "Baby&Kids'Fashion"] },
    
      { name: "Beauty & Personal Care", 
        icon: <FaBath />,
      sub: ["Hair Beauty", "Face Care", "Oral care", "Body Care", "Fragrance", "Makeup", "Sexual Wellness", "Tools & Accessories", "Vitamins & Supplements", "Massagers", "Health & Beauty Services"] },
    
      { name: "Services", 
        icon: <FaBriefcase />,
      sub: ["Building & Trades Services", "Car Services", "Computer & IT Services", "Repair Services", "Cleaning Services", "Printing Services", "Manufacturing Services", "Logistics Services", "Legal Services", "Tax & Financial Services", "Recruitment Services", "Rental Services", "Chauffeur & Airport Transfer Services", "Travel Agents & Tous", "Classes & Courses", "Child Care & Education Services", "Health & Beauty Services", "Fitness & Personal Training Services", "Party, Catering & Event Services", "DJ & Entertainment Services", "Wedding Venues & Services", "Photography & Video Services", "Landscaping & Gardening Services", "Pet services", "Other Services"] },
    
      { name: "Repair & Construction", 
        icon: <FaTools />,
      sub: ["Electrical Equipment", "Building Materials & Supplies", "Plumbing & Water Systems", "Electical Hand Tools", "Hand Tools", "Measuring & Testing Tools", "Hardware & Fasteners", "Doors & Security", "Windows & Glass", "Other Repair & Construction Items", "Building & Trades Services", "Repair Services"] },
    
      { name: "Commercial Equipment", 
        icon: <FaScrewdriver />,
      sub: ["Medical Equipment & Supplies", "Safety Equipment & Protective Gear", "Manufacturing Equipment", "Manufacturing Materials & Supplies", "Retail & Store Equipment", "Restaurant & Catering Equipment", "Stationery & Office Equipment", "Salon & Beauty Equipment", "Printing & Graphics Equipment", "Stage & Event Equipment", "Manufacturing Services",] },
    
      { name: "Leisure & Activities", 
        icon: <FaFootballBall />,
      sub: ["Sport Equipment", "Massagers", "Musical Instruments & Gear", "Books & Table Games", "Arts, Crafts & Awards", "Outdoor Gear", "Smoking Accessories", "Music & Video", "Fitness & Personal Training Services"] },
   
      { name: "Babies & Kids", 
        icon: <FaBaby />,
      sub: ["Toys, Games & Bikes", "Children's Furniture", "Children's Clothes", "Children's Shoes", "Babies & Kids Accesssories", "Baby Gear & Equipment", "Care & Feeding", "Maternity & Pregnancy", "Transport & Safety", "Playground Equipment", "Child Care & Equipment Services" ] },
    
      { name: "Food, Agriculture & Farming", 
        icon: <FaUtensils />,
      sub: ["Food & Beverages", "Farm Animals", "Seeds & Fertilizers", "Farm Machinery & Equipment", "Farm Animal Feed & Suppliments", ] }, 
    
      { name: "Animals & Pets", 
        icon: <FaDog />,
      sub: ["Pets Accessories", "Cats & Kittens", "Dogs & Puppies", "Fish", "Birds", "Other Animals", "Pet Services" ] },
    
      { name: "Jobs", 
        icon: <FaBook />,
      sub: ["Advertising & Marketing Jobs", "Accounting & Finance Jobs", "Arts & Entertainment Jobs", "Childcare & Babysitting Jobs", "Clerical & Administrative Jobs", "Computing & IT Jobs", "Construction & Skilled Trade Jobs", "Consulting & Strategy Jobs", "Customer Services Jobs", "Engineering & Architecture Jobs", "Farming & Veterinary Jobs", "Gardening & Landscaping Jobs", "Health & Beauty Jobs", "HealthCare & Nursing Jobs", "Hotel Jobs", "Housekeeping & Cleaning Jobs", "Human Resources Jobs", "Internship Jobs", "Logistics & Transportation Jobs", "Management Jobs", "Manual Jobs", "Manufacturing Jobs", "Office Jobs", "Part-time & Weekend Jobs", "Research & Survey Jobs", "Restaurant & Bar Jobs", "Retail Jobs", "Sales & Telemarketing Jobs", "Security Jobs", "Sports Club Jobs", "Teaching Jobs", "Technology Jobs", "Travel & Tourism Jobs", "Other Jobs"] },
    
      { name: "Seeking Work-CVs", 
        icon: <FaFileAlt />,
      sub: ["Advertising & Marketing CVs", "Accounting & Finance CVs", "Arts & Entertainment CVs", "Childcare & Babysitting CVs", "Clerical & Administrative CVs", "Computing & IT CVs", "Construction & Skilled Trade CVs", "Consulting & Strategy CVs", "Customer Services Jobs", "Engineering & Architecture CVs", "Farming & Veterinary CVs", "Gardening & Landscaping CVs", "Health & Beauty CVs", "HealthCare & Nursing CVs", "Hotel CVs", "Housekeeping & Cleaning CVs", "Human Resources CVs", "Internship CVs", "Logistics & Transportation CVs", "Management CVs", "Manual CVs", "Manufacturing CVs", "Office CVs", "Part-time & Weekend CVs", "Research & Survey CVs", "Restaurant & Bar CVs", "Retail CVs", "Sales & Telemarketing CVs", "Security CVs", "Sports Club CVs", "Teaching Cvs", "Technology CVs", "Travel & Tourism CVs", "Other Cvs"] },
];

return (
 <div className="sidebar"
  onMouseLeave={() => setSelected(null)}>

    <div className="sidebar-left"
    >
      {(showAll ? categories : categories.slice(0, 6)).map((item, i) => (
        <div
          key={i}
          className="category"
          onMouseEnter={() => setSelected(item)}
          >

        <span className="arrow">{item.icon}</span>
          <span className="text">{item.name}</span>
</div>
      ))}

      {categories.length > 6 && (
        <div className="show-more" onClick={() => setShowALL( !showAll )}>
          <FaChevronDown className={showAll ? "rotate" : ""} />
        </div>
      )}
    </div>

    {selected && (
      <div className="sidebar-right">
        {(expanded
          ? selected.sub
          : selected.sub.slice(0, limit)
        ).map((sub, i) => (
          <div key={i} className="sub-item">
            {sub}
          </div>
        ))}

        {selected.sub.length > 4 && (
          <div
            className="see-more"
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? (
              <>
                <FaChevronUp />
              </>
            ) : (
              <>
                <FaChevronDown />
              </>
            )}
          </div>
        )}
      </div>
    )}





</div>
);
}
export default Sidebar;


import Cards from "./Components/Cards"


const App = () => {
 
  
      const jobOpenings = [
  {
    companyLogo: "https://thfvnext.bing.com/th/id/OIP.uBYsSL7JDekYP3VpxWZvYQHaHa?w=159&h=180&c=7&r=0&o=7&cb=thfvnextfalcon&pid=1.7&rm=3",
    companyName: "Google",
    released: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$65/hr",
    place: "Bangalore, India"
  },
  {
    
    companyLogo: "https://static.vecteezy.com/system/resources/previews/027/127/473/non_2x/microsoft-logo-microsoft-icon-transparent-free-png.png",
    companyName: "Microsoft",
    released: "2 weeks ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$55/hr",
    place: "Hyderabad, India"
  },
  {
  
    companyLogo: "https://i.pinimg.com/originals/01/ca/da/01cada77a0a7d326d85b7969fe26a728.jpg",
    released: "3 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$80/hr",
    place: "Mumbai, India"
  },
  {
   
    companyLogo: "https://www.ashkon.com/images/stock/META.png",
    companyName: "Meta",
    released: "1 week ago",
    post: "UI Engineer",
    tag1: "Remote",
    tag2: "Mid Level",
    pay: "$75/hr",
    place: "Delhi, India"
  },
  {
    companyLogo: "https://substackcdn.com/image/fetch/f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8ed3d547-94ff-48e1-9f20-8c14a7030a02_2000x2000.jpeg",
    companyName: "Apple",
    released: "10 days ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$90/hr",
    place: "Bangalore, India"
  },
  {
   
    companyLogo: "https://thfvnext.bing.com/th/id/OIP.Of2MrfKXGN1chuR1adiytQHaHa?w=187&h=187&c=7&r=0&o=7&cb=thfvnextfalcon&pid=1.7&rm=3",
    companyName: "Netflix",
    released: "4 weeks ago",
    post: "Web Developer",
    tag1: "Contract",
    tag2: "Mid Level",
    pay: "$85/hr",
    place: "Pune, India"
  },
  {

    companyLogo: "https://vectorseek.com/wp-content/uploads/2021/01/Adobe-Logo-Vector-600x600.jpg",
    companyName: "Adobe",
    released: "6 days ago",
    post: "JavaScript Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$50/hr",
    place: "Noida, India"
  },
  {
    
    companyLogo: "https://thfvnext.bing.com/th/id/OIP.5lvK2esigr_VFcouzvNhwQHaHa?w=162&h=180&c=7&r=0&o=7&cb=thfvnextfalcon&pid=1.7&rm=3",
    companyName: "NVIDIA",
    released: "8 weeks ago",
    post: "Software Development Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$95/hr",
    place: "Hyderabad, India"
  },
  {
   
    companyLogo: "https://tse1.mm.bing.net/th/id/OIP.wbt_7DXd4voBHjXNQ_3KCgHaHa?r=0&cb=thfvnextfalcon&pid=ImgDet&w=206&h=206&c=7&o=7&rm=3",
    companyName: "Uber",
    released: "12 days ago",
    post: "Frontend Architect",
    tag1: "Remote",
    tag2: "Senior Level",
    pay: "$88/hr",
    place: "Chennai, India"
  },
  {
   
    companyLogo: "https://thfvnext.bing.com/th/id/OIP.Q3cOy4ttb9T-HcVHOoJIewHaHa?w=188&h=187&c=7&r=0&o=7&cb=thfvnextfalcon&pid=1.7&rm=3",
    companyName: "Salesforce",
    released: "10 weeks ago",
    post: "React UI Developer",
    tag1: "Part Time",
    tag2: "Mid Level",
    pay: "$60/hr",
    place: "Mumbai, India"
  }
];

return(
  <div className="parent">
    {jobOpenings.map(function(elem){
      return <Cards company={elem.companyName} date={elem.released} post={elem.post} type={elem.tag1} level={elem.tag2} pay={elem.pay} place={elem.place} logo={elem.companyLogo}/>    }
      )
      }
  </div>
)
}
export default App;

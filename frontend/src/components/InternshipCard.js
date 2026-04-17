function InternshipCard({data}){

return(

<div style={{
border:"1px solid gray",
padding:"15px",
margin:"10px",
borderRadius:"10px"
}}>

<h3>{data.role}</h3>

<p>Company: {data.company}</p>

<p>Location: {data.location}</p>

<p>Last Date: {data.lastDate}</p>

<button>Apply</button>

</div>

)

}

export default InternshipCard
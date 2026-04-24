const projects=[
{
title:"Rental Management System",
tech:"React Native, Node.js, Firebase",
desc:"Mobile application with user registration, billing and push notifications."
},
{
title:"Railway Reservation System",
tech:"Java, JavaFX, Swing, MySQL",
desc:"Desktop reservation system with seat booking and authentication."
}
]

export default function Projects(){
return(
<section id="projects" className="py-20 px-8">
<h2 className="text-4xl font-bold text-center mb-12">
Projects
</h2>

<div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">

{projects.map((project)=>(
<div
key={project.title}
className="bg-gray-900 p-8 rounded-xl"
>

<h3 className="text-2xl font-semibold mb-4">
{project.title}
</h3>

<p className="text-blue-400 mb-4">
{project.tech}
</p>

<p className="text-gray-300">
{project.desc}
</p>

</div>
))}

</div>
</section>
)
}
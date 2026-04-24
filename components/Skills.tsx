const skills = [
"Java",
"Python",
"JavaScript",
"React Native",
"Node.js",
"Next.js",
"MySQL",
"MongoDB",
"Firebase",
"Git",
"DSA",
"Machine Learning"
]

export default function Skills(){
return(
<section className="py-20 px-8 bg-gray-900">
<h2 className="text-4xl font-bold text-center mb-12">
Skills
</h2>

<div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
{skills.map((skill)=>(
<div
key={skill}
className="bg-gray-800 p-6 rounded-xl text-center hover:scale-105 transition"
>
{skill}
</div>
))}
</div>
</section>
)
}
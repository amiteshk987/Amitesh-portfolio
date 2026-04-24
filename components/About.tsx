export default function About(){
return(
<section className="py-20 px-8 max-w-6xl mx-auto">
<h2 className="text-4xl font-bold mb-8">About Me</h2>

<p className="text-gray-300 leading-8">
Motivated MCA student with strong foundations in software development,
data structures and modern technologies. Skilled in Java, Python,
React Native, Node.js and databases.
</p>

<div className="grid md:grid-cols-2 gap-8 mt-10">

<div className="bg-gray-900 p-6 rounded-xl">
<h3 className="text-xl font-semibold mb-3">Education</h3>

<p>MCA — GL Bajaj College (2024-2026)</p>
<p>BCA — St Xavier College (2021-2024)</p>

</div>

<div className="bg-gray-900 p-6 rounded-xl">
<h3 className="text-xl font-semibold mb-3">Coding</h3>

<p>200+ Problems Solved on LeetCode & GFG</p>

</div>

</div>
</section>
)
}
export default function Hero(){
return(
<section className="min-h-screen flex items-center justify-center text-center">
<div>
<h1 className="text-6xl font-bold mb-4">
Hi, I'm <span className="text-blue-500">Amitesh Kumar</span>
</h1>

<h2 className="text-2xl text-gray-400 mb-6">
MCA Student | Full Stack Developer | AI/ML Enthusiast
</h2>

<p className="max-w-2xl mx-auto text-gray-300 mb-8">
Passionate about building scalable applications and solving
real-world problems using modern technologies.
</p>

<div className="flex gap-4 justify-center">
<a
href="#projects"
className="bg-blue-600 px-6 py-3 rounded-xl hover:bg-blue-700"
>
View Projects
</a>

<a
href="https://drive.google.com/file/d/1xrmnHAxBPQAzVZ58Lvnr6ti10qaw_pvO/view?usp=sharing"
className="border border-white px-6 py-3 rounded-xl"
>
Download Resume
</a>
</div>
</div>
</section>
)
}
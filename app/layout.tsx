import './globals.css'

export const metadata = {
 title: "Amitesh Kumar Portfolio",
 description: "Full Stack Developer Portfolio"
}

export default function RootLayout({
 children,
}: {
 children: React.ReactNode
}) {
 return (
<html lang="en">
<body className="bg-gray-950 text-white">
{children}
</body>
</html>
)
}
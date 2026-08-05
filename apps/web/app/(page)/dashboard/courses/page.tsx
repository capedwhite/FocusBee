import SideNavbar from "@/components/sidenavbar"
import CourseCatalog from "@/components/course-catalog"

export default function CoursesPage() {
	return (
		<div className="flex min-h-screen bg-slate-50">
			<SideNavbar />
			<main className="flex-1 overflow-y-auto">
				<CourseCatalog />
			</main>
		</div>
	)
}
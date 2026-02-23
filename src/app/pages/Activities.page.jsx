import ActivitySB from "../components/ActivitySB";
import { ueventSB } from "../data/upcomingevents";

export default function ActivitiesPage() {
	return (
		<div className="py-14">
			<ActivitySB chapter={ueventSB} />
		</div>
	);
}

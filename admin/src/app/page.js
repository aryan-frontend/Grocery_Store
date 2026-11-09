import DashboardBoxes from "@/components/DashboardBoxes";
import { ProductComponent } from "@/components/Products";
import { SalesAndUsersComponent } from "@/components/SalesAndUsersChart";
import { UsersComponent } from "@/components/Users";

export default function Home() {
  return (
    <div className="p-5">
      <DashboardBoxes />
      <div className="py-3">
        <ProductComponent />
      </div>


      <UsersComponent />

      <SalesAndUsersComponent/>

    </div>
  );
}

import ProfileInfo from "../Component/ProfilePageCode/ProfileInfo";
import MyOrders from "../Component/ProfilePageCode/MyOrders";
import MyAddress from "../Component/ProfilePageCode/MyAddress";
import AccountSettings from "../Component/ProfilePageCode/AccountSettings";

function ProfilePage() {
  return (
    <>
      <ProfileInfo />
      <MyOrders />
      <MyAddress />
      <AccountSettings />
    </>
  );
}

export default ProfilePage;
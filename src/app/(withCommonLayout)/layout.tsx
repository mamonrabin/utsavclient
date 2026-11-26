import Footer from "@/components/footer/Footer";
import AnnouncementBar from "@/components/navbar/AnnouncementBar";
import Navbar from "@/components/navbar/Navbar";
import MessengerBtn from "@/utils/MessengerBtn";
import ScrollToBottomToTop from "@/utils/ScrollToBottomToTop";

const Layout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <div className="flex flex-col">
      <AnnouncementBar />
      <Navbar />
      <MessengerBtn/>
      <ScrollToBottomToTop/>
      {children}
      <Footer/>
    </div>
  );
};

export default Layout;

import { Fragment, useState } from "react";
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  Popover,
  PopoverGroup,
  Tab,
  TabGroup,
  TabList,
  TabPanel,
  TabPanels,
} from "@headlessui/react";
import {
  Bars3Icon,
  MagnifyingGlassIcon,
  ShoppingBagIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { Avatar, Button, Menu, MenuItem } from "@mui/material";
import { deepPurple } from "@mui/material/colors";
import { Transition } from "@headlessui/react";
import { navigation } from "./navigationData";
import { useLocation, useNavigate } from "react-router-dom";
import AuthModal from "../../Auth/AuthModal";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { getUser } from "../../../State/Auth/Action";
import { logout } from "../../../State/Auth/Action";
import MiniCartDrawer from "../Cart/MiniCartDrawer"; // ✅ import Drawer bạn đã viết

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const [openAuthModal, setOpenAuthModal] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const openUserMenu = Boolean(anchorEl);
  const jwt = localStorage.getItem("jwt");
  const { auth } = useSelector((store) => store);
  const { cart } = useSelector((state) => state);
  const dispatch = useDispatch();
  const location = useLocation();
  const [cartOpen, setCartOpen] = useState(false);


  const handleUserClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseUserMenu = (event) => {
    setAnchorEl(null);
  };

  const handleOpen = () => {
    setOpenAuthModal(true);
  };
  const handleClose = () => {
    setOpenAuthModal(false);
  };

  const handleCategoryClick = (category, section, item, close) => {
    navigate(`/${category.id}/${section.id}/${item.id}`);
    close();
  };

  useEffect(() => {
    if (jwt) {
      dispatch(getUser(jwt));
    }
  }, [jwt, auth.jwt]);

  useEffect(() => {
    if (auth.user) {
      handleClose();
    }
    if (location.pathname === "/login" || location.pathname === "/register") {
      navigate(-1);
    }
  }, [auth.user]);

  const handleLogout = () => {
    dispatch(logout());
    handleCloseUserMenu();
  };

  return (
    <div className="bg-white">
      {/* Mobile menu */}
      <Dialog open={open} onClose={setOpen} className="relative z-40 lg:hidden">
        <DialogBackdrop
          transition
          className="fixed inset-0 bg-black/25 transition-opacity duration-300 ease-linear data-closed:opacity-0"
        />
        <div className="fixed inset-0 z-40 flex">
          <DialogPanel
            transition
            className="relative flex w-full max-w-xs transform flex-col overflow-y-auto bg-white pb-12 shadow-xl transition duration-300 ease-in-out data-closed:-translate-x-full"
          >
            <div className="flex px-4 pt-5 pb-2">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="relative -m-2 inline-flex items-center justify-center rounded-md p-2 text-gray-400"
              >
                <span className="absolute -inset-0.5" />
                <span className="sr-only">Close menu</span>
                <XMarkIcon aria-hidden="true" className="size-6" />
              </button>
            </div>

            {/* Links */}
            <TabGroup className="mt-2">
              <div className="border-b border-gray-200">
                <TabList className="-mb-px flex space-x-8 px-4">
                  {navigation.categories.map((category) => (
                    <Tab
                      key={category.name}
                      className="flex-1 border-b-2 border-transparent px-1 py-4 text-base font-medium whitespace-nowrap text-gray-900 data-selected:border-indigo-600 data-selected:text-indigo-600"
                    >
                      {category.name}
                    </Tab>
                  ))}
                </TabList>
              </div>
              <TabPanels as={Fragment}>
                {navigation.categories.map((category) => (
                  <TabPanel
                    key={category.name}
                    className="space-y-10 px-4 pt-10 pb-8"
                  >
                    <div className="grid grid-cols-2 gap-x-4">
                      {category.featured.map((item) => (
                        <div key={item.name} className="group relative text-sm">
                          <img
                            alt={item.imageAlt}
                            src={item.imageSrc}
                            className="aspect-square w-full rounded-lg bg-gray-100 object-cover group-hover:opacity-75"
                          />
                          <a
                            href={item.href}
                            className="mt-6 block font-medium text-gray-900"
                          >
                            <span
                              aria-hidden="true"
                              className="absolute inset-0 z-10"
                            />
                            {item.name}
                          </a>
                          <p aria-hidden="true" className="mt-1">
                            Shop now
                          </p>
                        </div>
                      ))}
                    </div>
                    {category.sections.map((section) => (
                      <div key={section.name}>
                        <p
                          id={`${category.id}-${section.id}-heading-mobile`}
                          className="font-medium text-gray-900"
                        >
                          {section.name}
                        </p>
                        <ul
                          role="list"
                          aria-labelledby={`${category.id}-${section.id}-heading-mobile`}
                          className="mt-6 flex flex-col space-y-6"
                        >
                          {section.items.map((item) => (
                            <li key={item.name} className="flow-root">
                              <a
                                href={item.href}
                                className="-m-2 block p-2 text-gray-500"
                              >
                                {item.name}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </TabPanel>
                ))}
              </TabPanels>
            </TabGroup>

            <div className="space-y-6 border-t border-gray-200 px-4 py-6">
              {navigation.pages.map((page) => (
                <div key={page.name} className="flow-root">
                  <a
                    href={page.href}
                    className="-m-2 block p-2 font-medium text-gray-900"
                  >
                    {page.name}
                  </a>
                </div>
              ))}
            </div>

            <div className="space-y-6 border-t border-gray-200 px-4 py-6">
              <div className="flow-root">
                <a
                  href="#"
                  className="-m-2 block p-2 font-medium text-gray-900"
                >
                  Sign in
                </a>
              </div>
              <div className="flow-root">
                <a
                  href="#"
                  className="-m-2 block p-2 font-medium text-gray-900"
                >
                  Create account
                </a>
              </div>
            </div>

            <div className="border-t border-gray-200 px-4 py-6">
              <a href="#" className="-m-2 flex items-center p-2">
                <img
                  alt=""
                  src="https://tailwindcss.com/plus-assets/img/flags/flag-canada.svg"
                  className="block h-auto w-5 shrink-0"
                />
                <span className="ml-3 block text-base font-medium text-gray-900">
                  CAD
                </span>
                <span className="sr-only">, change currency</span>
              </a>
            </div>
          </DialogPanel>
        </div>
      </Dialog>

      <header className="relative bg-[#f8f5f0] shadow-sm border-b border-[#e2d9cc]">
        {/* Thanh thông báo */}
        <p className="flex h-10 items-center justify-center bg-[#c1a35e] text-sm font-semibold text-white sm:px-6 lg:px-8">
          Q-Boutique – Elegance Never Goes Out of Style ✨
        </p>

        <nav aria-label="Top" className="mx-auto">
          <div className="flex h-20 items-center px-10">
            {/* Nút menu mobile */}
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="rounded-md bg-transparent p-2 text-[#3b2f2f] lg:hidden hover:text-[#c1a35e]"
            >
              <span className="sr-only">Open menu</span>
              <Bars3Icon aria-hidden="true" className="h-6 w-6" />
            </button>

            {/* Logo */}
            <div className="ml-4 flex lg:ml-0 items-center">
              <a href="/" className="flex items-center space-x-2">
                <img
                  src="/images/QBoutique.png"
                  alt="Q-Boutique Logo"
                  className="h-12 w-auto"
                />
                <span className="text-xl font-serif tracking-wide text-[#2c1810]">
                  Q-<span className="text-[#c1a35e]">Boutique</span>
                </span>
              </a>
            </div>

            {/* Menu chính */}
            <PopoverGroup className="hidden lg:ml-12 lg:block">
              <div className="flex h-full space-x-8">
                {navigation.categories.map((category) => (
                  <Popover key={category.name} className="flex">
                    {({ open, close }) => (
                      <>
                        <div className="relative flex">
                          <Popover.Button
                            className={classNames(
                              open
                                ? "text-[#c1a35e] border-[#c1a35e]"
                                : "text-[#2c1810] border-transparent hover:text-[#c1a35e]",
                              "relative z-10 -mb-px flex items-center border-b-2 pt-px text-sm font-medium transition-colors duration-200"
                            )}
                          >
                            {category.name}
                          </Popover.Button>
                        </div>
                        <Transition
                          as={Fragment}
                          enter="transition ease-out duration-200"
                          enterFrom="opacity-0 translate-y-2"
                          enterTo="opacity-100 translate-y-0"
                          leave="transition ease-in duration-150"
                          leaveFrom="opacity-100 translate-y-0"
                          leaveTo="opacity-0 translate-y-2"
                        >
                          <Popover.Panel
                            className="absolute inset-x-0 top-full z-30 w-full 
    bg-[var(--main-bg)] text-[var(--text-main)]
    shadow-2xl border-t border-[var(--border-soft)]
    rounded-b-3xl backdrop-blur-sm
    transition-all duration-300"
                          >
                            <div
                              aria-hidden="true"
                              className="absolute inset-0 top-1/2 bg-white/90 shadow-md"
                            />

                            <div className="relative bg-[var(--main-bg)]">
                              <div className="mx-auto max-w-7xl px-12">
                                <div className="grid grid-cols-2 gap-x-12 gap-y-14 py-20">
                                  {/* Featured images */}
                                  <div className="col-start-2 grid grid-cols-2 gap-x-10">
                                    {category.featured.map((item) => (
                                      <div
                                        key={item.name}
                                        className="group relative text-lg sm:text-base"
                                      >
                                        <div
                                          className="aspect-h-1 aspect-w-1 overflow-hidden 
                rounded-2xl bg-gray-100 shadow-md
                group-hover:shadow-2xl group-hover:scale-[1.04]
                transition-transform duration-300 ease-out"
                                        >
                                          <img
                                            src={item.imageSrc}
                                            alt={item.imageAlt}
                                            className="object-cover object-center"
                                          />
                                        </div>
                                        <a
                                          href={item.href}
                                          className="mt-6 block font-serif font-semibold text-[1.25rem]
                  text-[var(--text-main)] hover:text-[var(--accent)]
                  tracking-wide transition-colors"
                                        >
                                          <span
                                            aria-hidden="true"
                                            className="absolute inset-0 z-10"
                                          />
                                          {item.name}
                                        </a>
                                        <p
                                          aria-hidden="true"
                                          className="mt-2 text-[0.95rem] italic text-gray-500 
                  group-hover:text-[var(--accent)]"
                                        >
                                          Shop now
                                        </p>
                                      </div>
                                    ))}
                                  </div>

                                  {/* Section links */}
                                  <div className="row-start-1 grid grid-cols-3 gap-x-12 gap-y-12 text-[1.05rem]">
                                    {category.sections.map((section) => (
                                      <div key={section.name}>
                                        <p
                                          id={`${section.name}-heading`}
                                          className="font-serif text-xl font-semibold text-[var(--text-main)] 
                  border-b-2 border-[var(--accent)] pb-3 mb-4 uppercase tracking-wide"
                                        >
                                          {section.name}
                                        </p>
                                        <ul
                                          role="list"
                                          aria-labelledby={`${section.name}-heading`}
                                          className="mt-4 space-y-3 sm:mt-3 sm:space-y-2"
                                        >
                                          {section.items.map((item) => (
                                            <li
                                              key={item.name}
                                              className="flex"
                                            >
                                              <p
                                                onClick={() =>
                                                  handleCategoryClick(
                                                    category,
                                                    section,
                                                    item,
                                                    close
                                                  )
                                                }
                                                className="cursor-pointer text-[1.05rem] font-medium 
                        hover:text-[var(--accent)] transition-colors duration-200"
                                              >
                                                {item.name}
                                              </p>
                                            </li>
                                          ))}
                                        </ul>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </Popover.Panel>
                        </Transition>
                      </>
                    )}
                  </Popover>
                ))}
              </div>
            </PopoverGroup>

            {/* Khu vực bên phải */}
            <div className="ml-auto flex items-center space-x-4">
              {/* Đăng nhập / Avatar */}
              <div className="hidden lg:flex items-center space-x-3">
                {auth.user?.firstName ? (
                  <div>
                    <Avatar
                      onClick={handleUserClick}
                      aria-controls={open ? "basic-menu" : undefined}
                      aria-haspopup="true"
                      aria-expanded={open ? "true" : undefined}
                      sx={{
                        bgcolor: "#c1a35e",
                        color: "white",
                        cursor: "pointer",
                      }}
                    >
                      {auth.user?.firstName[0].toUpperCase()}
                    </Avatar>
                    <Menu
                      id="basic-menu"
                      anchorEl={anchorEl}
                      open={openUserMenu}
                      onClose={handleCloseUserMenu}
                      MenuListProps={{
                        "aria-labelledby": "basic-button",
                      }}
                      PaperProps={{
                        elevation: 4,
                        sx: {
                          mt: 1.5,
                          minWidth: 180,
                          borderRadius: 2,
                          bgcolor: "#fffaf0", // nền ngà vàng nhẹ (cổ điển)
                          border: "1px solid #e5e7eb",
                          boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
                          "& .MuiMenuItem-root": {
                            px: 2.5,
                            py: 1.2,
                            fontSize: "0.95rem",
                            fontWeight: 500,
                            color: "#4b5563",
                            transition: "all 0.2s ease",
                          },
                          "& .MuiMenuItem-root:hover": {
                            bgcolor: "#f1e5bc", // vàng nhạt khi hover
                            color: "#000",
                            transform: "translateX(3px)", // hiệu ứng trượt nhẹ
                          },
                        },
                      }}
                    >
                        <MenuItem onClick={() => {
                            handleCloseUserMenu();   // đóng menu
                            navigate("/Auth/ProfilePage");    // chuyển hướng đến trang hồ sơ
                          }}>
                        👤 Hồ sơ cá nhân
                        
                        </MenuItem>


                      <MenuItem onClick={() => {
                            handleCloseUserMenu();
                            navigate("/account/order");
                          }}>
                        🛍️ Đơn hàng của tôi
                      </MenuItem>

                      <MenuItem
                        onClick={handleLogout}
                        sx={{
                          borderTop: "1px solid #e5e7eb",
                          mt: 1,
                          color: "#b91c1c",
                          "&:hover": {
                            bgcolor: "#fee2e2",
                            color: "#7f1d1d",
                          },
                        }}
                      >
                        🚪 Đăng xuất
                      </MenuItem>
                    </Menu>
                  </div>
                ) : (
                  <Button
                    onClick={handleOpen}
                    className="text-sm font-medium text-[#2c1810] hover:text-[#c1a35e] transition"
                  >
                    Sign in
                  </Button>
                )}
              </div>

              {/* Giỏ hàng */}
              {/* Giỏ hàng */}
              <div className="flow-root">
                <Button
                  onClick={() => setCartOpen(true)} // ✅ mở drawer khi click
                  className="group -m-2 flex items-center p-2 text-[#2c1810] hover:text-[#c1a35e] transition"
                >
                  <ShoppingBagIcon
                    className="h-6 w-6 flex-shrink-0"
                    aria-hidden="true"
                  />
                  <span className="ml-2 text-sm font-medium group-hover:text-[#c1a35e]">
                    {cart?.cartItems?.length || 0} {/* ✅ hiện số lượng thật */}
                  </span>
                </Button>
                <MiniCartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
              </div>

            </div>
          </div>
        </nav>
      </header>

      <AuthModal handleClose={handleClose} open={openAuthModal} />
    </div>
  );
}

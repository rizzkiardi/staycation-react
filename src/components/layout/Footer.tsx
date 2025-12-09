const Footer = () => {
  return (
    <>
      <footer className="container mx-auto mt-10 font-inter">
        <div className="w-full flex md:flex-col-4 justify-between">
          <div>
            <a href="" className="font-semibold text-lg">
              STAYCATION
            </a>
            <p>We kaboom your beauty holiday instantly and memorable</p>
          </div>
          <div>
            <ul>
              <li>
                <a href="">For Beginners</a>
              </li>
              <li>
                <a href="">New Account</a>
              </li>
              <li>
                <a href="">Book a Room</a>
              </li>
              <li>
                <a href="">payments</a>
              </li>
            </ul>
          </div>
          <div>
            <ul>
              <li>
                <a href="">Explore Us</a>
              </li>
              <li>
                <a href="">About</a>
              </li>
              <li>
                <a href="">Privacy Policy</a>
              </li>
              <li>
                <a href="">Term & Conditions</a>
              </li>
            </ul>
          </div>
          <div>
            <a href="">Getting Touch</a>
            <p>Support@staycation.id</p>
            <p>021 - 2208 - 1996</p>
            <p>Staycation Oy, Jakarta</p>
          </div>
        </div>
        <p className="text-center my-7">
          Copyright 2019 • All rights reserved • Staycation
        </p>
      </footer>
    </>
  );
};

export default Footer;

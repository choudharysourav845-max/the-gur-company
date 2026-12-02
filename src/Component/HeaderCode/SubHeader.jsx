import "./SubHeader.css";
function SubHeader() {
  const offers = [
    "Get 10% OFF on Your First Order",
    "Get 10% OFF on Your First Order",
    "Get 10% OFF on Your First Order",
    "Get 10% OFF on Your First Order",
  ];

  return (
    <div className="sub-header">
      <div className="sub-header-track">

        {[1, 2].map((group) => (
          <div className="sub-header-group" key={group}>
            {offers.map((item, index) => (
              <span key={index}>{item}</span>
            ))}
          </div>
        ))}

      </div>
    </div>
  );
}

export default SubHeader;
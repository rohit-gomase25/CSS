import React from "react";
import "./App.css";


interface Holding {
  name: string;
  avgPrice: number;
  marketPrice: number;
  dayChange: number;
  dayPercent: number;
  returns: number;
  returnsPercent: number;
}

const Holdings: React.FC = () => {
  const holdings: Holding[] = [
    { name: "IRFC",                avgPrice: 142.80, marketPrice: 92.45,  dayChange: -2.79, dayPercent: -2.93, returns: -50.35,  returnsPercent: 35.26 },
    { name: "ITC",                 avgPrice: 400.30, marketPrice: 294.70, dayChange: -1.00, dayPercent: -0.34, returns: -105.60, returnsPercent: 26.38 },
    { name: "BHEL",                avgPrice: 211.65, marketPrice: 254.85, dayChange: -7.20, dayPercent: -2.75, returns:  43.20,  returnsPercent: 20.41 },
    { name: "JIO Financial Serv.", avgPrice: 273.10, marketPrice: 232.55, dayChange: -4.80, dayPercent: -2.02, returns: -40.55,  returnsPercent: 14.85 },
    { name: "NHPC",                avgPrice: 88.45,  marketPrice: 76.59,  dayChange: -0.61, dayPercent: -0.79, returns: -11.86,  returnsPercent: 13.41 },
  ];

  return (
    <>
     <h2 className="holdings-title">Holdings</h2>
     <div className="holdings-container">
       
      
      
      <div className="holdings-header">
        <div className="header-col">Company </div>
        <div className="header-col">Market price (1D%) </div>
        <div className="header-col">Returns (%) </div>
        <div className="header-col">Current (Invested) </div>
      </div>

      
      {holdings.map((h, i) => (
        <div className="holding-row" key={i}>

          
          <div className="col-company">
            <div className="company-name">{h.name}</div>
          </div>

          
          <div className="col">
            <div className="main-value">₹{h.marketPrice.toFixed(2)}</div>
            <div className={`sub-value ${h.dayChange < 0 ? "red" : "green"}`}>
              {h.dayChange.toFixed(2)} ({h.dayPercent.toFixed(2)}%)
            </div>
          </div>

          
          <div className="col">
            <div className="main-value">
              {h.returns > 0 ? "+₹" : "-₹"}{Math.abs(h.returns).toFixed(2)}
            </div>
            <div className={`sub-value ${h.returns < 0 ? "red" : "green"}`}>
              {h.returnsPercent.toFixed(2)}%
            </div>
          </div>

          
          <div className="col">
            <div className="main-value">₹{h.marketPrice.toFixed(2)}</div>
            <div className="invested-value">₹{h.avgPrice.toFixed(2)}</div>
          </div>

        </div>
      ))}

    </div>

    </>
    
    
  );
};

export default Holdings;
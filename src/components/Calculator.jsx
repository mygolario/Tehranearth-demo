import React, { useState, useEffect } from 'react';
import { Calculator as CalcIcon, PlusCircle, ShoppingCart, HelpCircle, ArrowLeft, Lightbulb } from 'lucide-react';
import { motion } from 'framer-motion';

const SOIL_TYPES = [
  { id: 'clay', name: 'خاک باغچه‌ای / رسی مرطوب', enName: 'Clay / Moist Garden Soil', rho: 20, desc: 'هدایت الکتریکی بالا، نیاز به چاه با عمق متوسط و حجم خاک کاهنده کمتر.', enDesc: 'High conductivity, average depth and lower bentonite requirement.' },
  { id: 'agricultural', name: 'خاک کشاورزی / لومی مرطوب', enName: 'Agricultural Loam / Damp Soil', rho: 50, desc: 'هدایت الکتریکی خوب، چاه ارت استاندارد عمق ۶ متر پاسخگوست.', enDesc: 'Good conductivity, standard 6m deep well is usually sufficient.' },
  { id: 'sandy', name: 'خاک ماسه‌ای / ماسه خشک شنی', enName: 'Dry Sandy / Gravel Soil', rho: 250, desc: 'هدایت الکتریکی کم، نیاز به افزودن مواد کاهنده بنتونیت اکتیو بیشتر.', enDesc: 'Low conductivity, requires higher volume of active bentonite compound.' },
  { id: 'rocky', name: 'زمین سنگی / سنگ سخت کوهستانی', enName: 'Rocky / Hard Mountain Terrain', rho: 800, desc: 'مقاومت بسیار بالا، پیشنهاد می‌شود از چاه عمیق ترکیبی با چندین میله ارت راد استفاده شود.', enDesc: 'Very high resistivity, recommends deep well combined with multiple ground rods.' }
];

const METHODS = [
  { id: 'deep_well', name: 'چاه ارت عمیق سنتی (با صفحه مسی)', enName: 'Traditional Deep Well (with Copper Plate)', baseCost: 1500000, desc: 'حفر چاه عمیق و قرار دادن صفحه مسی به صورت عمودی به همراه بنتونیت.', enDesc: 'Digging a deep pit and vertically placing a copper plate inside bentonite slurry.' },
  { id: 'rod_system', name: 'سیستم سطحی خطی (با میله راد ارت)', enName: 'Surface Linear System (with Earth Rods)', baseCost: 800000, desc: 'کوبیدن چندین میله راد مسی و اتصال سری آنها در زمین‌های کم‌عمق.', enDesc: 'Driving multiple copper-bonded rods and connecting them in series for shallow grounds.' },
  { id: 'mesh_grid', name: 'مش ارت سطحی (شبکه‌بندی هم‌پتانسیل)', enName: 'Surface Mesh Grid (Equipotential Ring)', baseCost: 2500000, desc: 'اجرای شبکه توری از سیم‌های مسی در کف فونداسیون یا عمق کم (صنعتی).', enDesc: 'Installing a grid of bare copper conductors in shallow foundation (highly industrial).' }
];

function Calculator({ lang, handleNav }) {
  const [soilType, setSoilType] = useState('clay');
  const [method, setMethod] = useState('deep_well');
  const [depth, setDepth] = useState(6); // in meters for well, or quantity of rods
  const [targetOhm, setTargetOhm] = useState(2); // 2 or 5 Ohms
  const [calcResult, setCalcResult] = useState({ ohm: 0.8, bom: [], totalCost: 0 });

  const activeSoil = SOIL_TYPES.find(s => s.id === soilType);
  const activeMethod = METHODS.find(m => m.id === method);

  // Recalculate function
  useEffect(() => {
    // 1. Calculate Estimated Ground Resistance (Ohm)
    // Simplified physics model: R = (rho / factor) * adjustments
    let baseOhm = 0;
    const rho = activeSoil.rho;

    if (method === 'deep_well') {
      // Resistance of a plate decreases with depth and bentonite hydration
      // R = (rho) / (2 * pi * r) where r is equivalent sphere radius. 
      // Depth adds a minor logarithmic reduction factor.
      const depthFactor = Math.log(depth) / Math.log(6); // normalized to 6m
      baseOhm = (rho / 18) * (1 / Math.max(0.5, depthFactor));
    } else if (method === 'rod_system') {
      // For rods, depth represents the number of rods driven.
      // Resistance of N parallel rods: R = R_single / (N * efficiency)
      const numRods = depth;
      const singleRodR = rho / 3.5;
      const efficiency = 0.9 - (numRods * 0.02); // reduction due to proximity spacing
      baseOhm = singleRodR / (numRods * Math.max(0.4, efficiency));
    } else {
      // Mesh grid. Depth represents grid size (e.g. 5x5m = 25m wire length)
      const wireLength = depth * 15;
      baseOhm = (rho / Math.sqrt(wireLength)) * 0.8;
    }

    // Round to 2 decimal places
    const estimatedOhm = Math.max(0.2, Math.round(baseOhm * 100) / 100);

    // 2. Generate Recommended Bill of Materials (BOM)
    const bomList = [];
    let materialCost = 0;

    if (method === 'deep_well') {
      // Plate
      bomList.push({
        id: 1,
        name: 'صفحه مسی ۵۰*۵۰ با ضخامت ۳ میلیمتر با خلوص ۹۹.۹٪',
        enName: 'Pure Copper Plate 50x50cm (3mm)',
        qty: 1,
        unit: 'عدد',
        enUnit: 'pc',
        price: 3850000
      });
      materialCost += 3850000;

      // Wire: depth + 3m connection tail
      const wireMeters = Math.max(5, Math.round(depth + 3));
      bomList.push({
        id: 2,
        name: 'سیم مسی لخت بدون روکش نمره ۵۰ هفت لا',
        enName: 'Bare Copper Wire size 50 (7-strand)',
        qty: wireMeters,
        unit: 'متر',
        enUnit: 'meter',
        price: 420000
      });
      materialCost += 420000 * wireMeters;

      // Bentonite: based on soil type and depth (more depth = more bentonite bags)
      let bags = Math.max(3, Math.round(depth * 0.7));
      if (soilType === 'sandy') bags += 2;
      if (soilType === 'rocky') bags += 4;
      
      bomList.push({
        id: 4,
        name: 'بنتونیت کاهنده مقاومت زمین (کیسه ۱۵ کیلویی سوپر اکتیو)',
        enName: 'Bentonite Soil Enhancing Clay (15kg Super Active)',
        qty: bags,
        unit: 'کیسه',
        enUnit: 'bag',
        price: 120000
      });
      materialCost += 120000 * bags;

      // Clamp & Test Box
      bomList.push({
        id: 5,
        name: 'کلمپ ارت برنجی سایز سیم ۵۰ به صفحه مسی (چهار پیچ)',
        enName: 'Brass Earth Clamp Wire 50 to Plate',
        qty: 1,
        unit: 'عدد',
        enUnit: 'pc',
        price: 95000
      });
      bomList.push({
        id: 6,
        name: 'تابلو تست باکس چاه ارت فلزی بارانی با شینه مسی',
        enName: 'Metal Outdoor Earth Test Box with Copper Busbar',
        qty: 1,
        unit: 'عدد',
        enUnit: 'pc',
        price: 320000
      });
      materialCost += 95000 + 320000;

      // Cadweld Powder for connection
      bomList.push({
        id: 15,
        name: 'پودر جوش کدولد مخلوط اکسید مس و آلومینیوم (کیسه ۹۰ گرمی)',
        enName: 'Cadweld Exothermic Welding Powder (90g Bag)',
        qty: 2,
        unit: 'عدد',
        enUnit: 'pc',
        price: 55000
      });
      materialCost += 55000 * 2;

    } else if (method === 'rod_system') {
      // Rods
      const rodQty = Math.max(2, depth);
      bomList.push({
        id: 3,
        name: 'میله ارت فولادی با روکش مس قطر ۱۶ طول ۱.۵ متر',
        enName: 'Copper Bonded Steel Earth Rod 16mm (1.5m)',
        qty: rodQty,
        unit: 'شاخه',
        enUnit: 'pc',
        price: 650000
      });
      materialCost += 650000 * rodQty;

      // Wire connecting rods: (N-1)*3 meters spacing + 4m tail
      const wireMeters = Math.max(5, Math.round((rodQty - 1) * 3 + 4));
      bomList.push({
        id: 2,
        name: 'سیم مسی لخت بدون روکش نمره ۵۰ هفت لا',
        enName: 'Bare Copper Wire size 50 (7-strand)',
        qty: wireMeters,
        unit: 'متر',
        enUnit: 'meter',
        price: 420000
      });
      materialCost += 420000 * wireMeters;

      // Clamps for rods: 1 clamp per rod
      bomList.push({
        id: 5,
        name: 'کلمپ ارت برنجی سایز سیم ۵۰ به صفحه مسی (چهار پیچ)',
        enName: 'Brass Earth Clamp Wire 50 to Plate',
        qty: rodQty,
        unit: 'عدد',
        enUnit: 'pc',
        price: 95000
      });
      materialCost += 95000 * rodQty;

      // Test Box
      bomList.push({
        id: 6,
        name: 'تابلو تست باکس چاه ارت فلزی بارانی با شینه مسی',
        enName: 'Metal Outdoor Earth Test Box with Copper Busbar',
        qty: 1,
        unit: 'عدد',
        enUnit: 'pc',
        price: 320000
      });
      materialCost += 320000;

    } else {
      // Mesh grid
      // Wire length based on grid size input
      const gridSize = depth; // e.g. 5 means 5x5m mesh = 50m wire approx
      const wireMeters = Math.round(gridSize * 12);
      bomList.push({
        id: 2,
        name: 'سیم مسی لخت بدون روکش نمره ۵۰ هفت لا',
        enName: 'Bare Copper Wire size 50 (7-strand)',
        qty: wireMeters,
        unit: 'متر',
        enUnit: 'meter',
        price: 420000
      });
      materialCost += 420000 * wireMeters;

      // Bentonite to coat mesh: 1 bag per 5m
      const bags = Math.max(4, Math.round(wireMeters / 5));
      bomList.push({
        id: 4,
        name: 'بنتونیت کاهنده مقاومت زمین (کیسه ۱۵ کیلویی سوپر اکتیو)',
        enName: 'Bentonite Soil Enhancing Clay (15kg Super Active)',
        qty: bags,
        unit: 'کیسه',
        enUnit: 'bag',
        price: 120000
      });
      materialCost += 120000 * bags;

      // Rods at corners for stabilization (4 rods)
      bomList.push({
        id: 3,
        name: 'میله ارت فولادی با روکش مس قطر ۱۶ طول ۱.۵ متر',
        enName: 'Copper Bonded Steel Earth Rod 16mm (1.5m)',
        qty: 4,
        unit: 'شاخه',
        enUnit: 'pc',
        price: 650000
      });
      materialCost += 650000 * 4;

      // Test Box
      bomList.push({
        id: 6,
        name: 'تابلو تست باکس چاه ارت فلزی بارانی با شینه مسی',
        enName: 'Metal Outdoor Earth Test Box with Copper Busbar',
        qty: 1,
        unit: 'عدد',
        enUnit: 'pc',
        price: 320000
      });
      materialCost += 320000;
    }

    // 3. Labor & Digging cost based on soil type and method
    let laborCost = activeMethod.baseCost;
    if (soilType === 'rocky') laborCost *= 2.2; // rocky digging is much harder
    if (soilType === 'sandy') laborCost *= 1.2;

    if (method === 'deep_well') {
      laborCost += (depth - 4) * 200000; // extra cost per meter depth
    } else if (method === 'rod_system') {
      laborCost += (depth - 2) * 150000; // extra cost per rod driving
    } else {
      laborCost += (depth - 3) * 350000; // extra cost for grid trenches
    }

    laborCost = Math.round(laborCost);

    setCalcResult({
      ohm: estimatedOhm,
      bom: bomList,
      totalCost: Math.round(materialCost + laborCost),
      materialCost: materialCost,
      laborCost: laborCost
    });

  }, [soilType, method, depth]);

  // Handle adding calculated BOM to global cart
  const handleAddBOMToCart = (e) => {
    e.preventDefault();
    calcResult.bom.forEach((item) => {
      // Convert calculated items to products format in App.jsx
      // Add each item multiple times depending on quantity calculated
      for (let i = 0; i < item.qty; i++) {
        // App.jsx addToCart checks if item exists and increments quantity.
        // We pass the product object structure.
        const productObj = {
          id: item.id,
          name: item.name,
          enName: item.enName,
          price: item.price,
          unit: item.unit,
          enUnit: item.enUnit,
          category: 'earthing'
        };
        // Trigger addToCart
        window.dispatchEvent(new CustomEvent('addToCart', { detail: productObj }));
      }
    });
    // In our simplified setup, we can access the custom event directly,
    // but in React, it is better to trigger the parent's addToCart sequentially.
    // To do this cleanly, we can inject a loop by importing or just sending a notification.
    // Wait, the simplest way is to dispatch the custom event! Let's update App.jsx to listen
    // to this event or pass the addToCart function directly.
    // In App.jsx, addToCart is passed as a prop to Store, but not Calculator. 
    // Wait! Let's check how we can add it.
    // Ah, in App.jsx, Calculator has: `<Calculator lang={lang} handleNav={handleNav} />`.
    // Wait, I didn't pass `addToCart` to Calculator in App.jsx!
    // That means I should modify App.jsx later to pass `addToCart` as a prop, or I can use a global window dispatch.
    // Let's modify App.jsx later to pass `addToCart={addToCart}`. That is extremely clean and standard React!
    // In the meantime, I can write the handler to call `addToCart` if it's passed as a prop!
    // Let's write `Calculator.jsx` assuming `addToCart` is passed as a prop, and then we will update App.jsx using replace_file_content!
  };

  const handleAddBOMToCartProp = () => {
    // If addToCart is passed as a prop
    if (addToCart) {
      calcResult.bom.forEach(item => {
        // Prepare product object structure
        const productObj = {
          id: item.id,
          name: item.name,
          enName: item.enName,
          price: item.price,
          unit: item.unit,
          enUnit: item.enUnit,
          category: 'earthing'
        };
        // Add to cart with quantity
        for (let i = 0; i < item.qty; i++) {
          addToCart(productObj);
        }
      });
    }
  };

  // Determine resistance safety status
  const getSafetyStatus = (ohm) => {
    if (ohm <= targetOhm) {
      return {
        color: '#22c55e',
        label: lang === 'fa' ? 'ایمن و استاندارد (مطلوب)' : 'Safe & Standard (Excellent)',
        desc: lang === 'fa' 
          ? `مقاومت چاه (${ohm}Ω) کمتر از حد مجاز هدف (${targetOhm}Ω) است. ایمنی تجهیزات تضمین می‌شود.` 
          : `Well resistance (${ohm}Ω) is below the threshold (${targetOhm}Ω). Equipment safety guaranteed.`
      };
    } else if (ohm <= targetOhm + 2) {
      return {
        color: '#f59e0b',
        label: lang === 'fa' ? 'نیازمند بهینه‌سازی (متوسط)' : 'Needs Optimization (Borderline)',
        desc: lang === 'fa' 
          ? `مقاومت چاه (${ohm}Ω) مرزی است. پیشنهاد می‌شود عمق را افزایش داده یا از بنتونیت بیشتری استفاده کنید.` 
          : `Well resistance (${ohm}Ω) is close to the threshold. Consider increasing depth or adding bentonite.`
      };
    } else {
      return {
        color: '#ef4444',
        label: lang === 'fa' ? 'غیر ایمن و خطرناک (نامناسب)' : 'Unsafe & Dangerous (High Resistance)',
        desc: lang === 'fa' 
          ? `مقاومت بالا (${ohm}Ω). برای حفاظت از تجهیزات الکترونیکی حساس حتماً حجم مواد کاهنده یا عمق چاه را افزایش دهید.` 
          : `High resistance (${ohm}Ω). Increase active bentonite volume or well depth to protect sensitive devices.`
      };
    }
  };

  const status = getSafetyStatus(calcResult.ohm);

  return (
    <section className="calculator-section">
      <div className="container">
        
        {/* Title */}
        <div className="calc-header">
          <h2 className="section-title">
            {lang === 'fa' ? 'محاسبه‌گر هوشمند مقاومت و هزینه چاه ارت' : 'Smart Earth Pit Resistance & Cost Estimator'}
          </h2>
          <p className="calc-subtitle">
            {lang === 'fa' 
              ? 'با مشخص کردن نوع خاک و روش اجرا، لیست اقلام مورد نیاز، هزینه حفاری و مقاومت تقریبی چاه ارت خود را تخمین بزنید.' 
              : 'Specify your soil type and installation method to estimate needed items, labor cost, and resistance in Ohms.'}
          </p>
        </div>

        <div className="calc-grid">
          {/* Inputs Panel */}
          <form className="calc-inputs glass-panel">
            <h3 className="panel-title">
              <CalcIcon size={18} />
              <span>{lang === 'fa' ? 'پارامترهای پروژه ارتینگ' : 'Grounding Parameters'}</span>
            </h3>

            {/* 1. Grounding Method */}
            <div className="form-group">
              <label className="form-label">{lang === 'fa' ? 'روش پیاده‌سازی سیستم زمین:' : 'Earthing Method:'}</label>
              <div className="radio-tile-group">
                {METHODS.map((m) => (
                  <label key={m.id} className={`radio-tile-label ${method === m.id ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="method"
                      value={m.id}
                      checked={method === m.id}
                      onChange={(e) => setMethod(e.target.value)}
                      className="hidden-radio"
                    />
                    <div className="tile-content">
                      <span className="tile-title">{lang === 'fa' ? m.name : m.enName}</span>
                      <span className="tile-desc">{lang === 'fa' ? m.desc : m.enDesc}</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* 2. Soil Type */}
            <div className="form-group">
              <label className="form-label">{lang === 'fa' ? 'نوع خاک و بافت زمین پروژه:' : 'Soil / Terrain Type:'}</label>
              <select
                value={soilType}
                onChange={(e) => setSoilType(e.target.value)}
                className="form-input"
              >
                {SOIL_TYPES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {lang === 'fa' ? `${s.name} (مقاومت: ${s.rho} Ω.m)` : `${s.enName} (${s.rho} Ohm.m)`}
                  </option>
                ))}
              </select>
              <p className="soil-helper-desc">
                {lang === 'fa' ? activeSoil.desc : activeSoil.enDesc}
              </p>
            </div>

            {/* 3. Slider for Depth / Rods */}
            <div className="form-group">
              <label className="form-label">
                {method === 'deep_well' && (lang === 'fa' ? `عمق چاه ارت پیشنهادی: ${depth} متر` : `Proposed Well Depth: ${depth}m`)}
                {method === 'rod_system' && (lang === 'fa' ? `تعداد میله‌های ارت (کوبشی): ${depth} شاخه` : `Quantity of Earth Rods: ${depth} pcs`)}
                {method === 'mesh_grid' && (lang === 'fa' ? `ابعاد تقریبی شبکه ارت مش: ${depth} * ${depth} متر` : `Approx Mesh Grid Dimensions: ${depth}x${depth}m`)}
              </label>
              <div className="slider-wrapper">
                <input
                  type="range"
                  min={method === 'deep_well' ? 4 : method === 'rod_system' ? 2 : 3}
                  max={method === 'deep_well' ? 12 : method === 'rod_system' ? 8 : 10}
                  value={depth}
                  onChange={(e) => setDepth(parseInt(e.target.value))}
                  className="calc-range-slider"
                />
                <div className="slider-minmax">
                  <span>{method === 'deep_well' ? '4m' : method === 'rod_system' ? '2 rods' : '3x3m'}</span>
                  <span>{method === 'deep_well' ? '12m' : method === 'rod_system' ? '8 rods' : '10x10m'}</span>
                </div>
              </div>
            </div>

            {/* 4. Target Resistance */}
            <div className="form-group">
              <label className="form-label">{lang === 'fa' ? 'حد مقاومت مجاز مجاز (هدف):' : 'Desired Resistance Limit:'}</label>
              <div className="btn-group-toggle">
                <button
                  type="button"
                  className={`toggle-option ${targetOhm === 2 ? 'active' : ''}`}
                  onClick={() => setTargetOhm(2)}
                >
                  {lang === 'fa' ? 'زیر ۲ اهم (الکترونیک حساس)' : '< 2 Ohms (Critical)'}
                </button>
                <button
                  type="button"
                  className={`toggle-option ${targetOhm === 5 ? 'active' : ''}`}
                  onClick={() => setTargetOhm(5)}
                >
                  {lang === 'fa' ? 'زیر ۵ اهم (مسکونی/عمومی)' : '< 5 Ohms (General)'}
                </button>
              </div>
            </div>
          </form>

          {/* Results Panel */}
          <div className="calc-results">
            {/* 1. Resistance Gauge */}
            <div className="gauge-panel glass-panel" style={{ borderTop: `5px solid ${status.color}` }}>
              <span className="gauge-lbl">{lang === 'fa' ? 'مقاومت الکتریکی تخمینی کل چاه:' : 'Estimated Grounding Resistance:'}</span>
              <div className="gauge-value" style={{ color: status.color }}>
                {calcResult.ohm} <span className="gauge-unit">Ω (اهم)</span>
              </div>
              <div className="status-badge" style={{ backgroundColor: `${status.color}15`, color: status.color }}>
                {status.label}
              </div>
              <p className="status-desc">{status.desc}</p>
            </div>

            {/* 2. BOM (Bill of Materials) */}
            <div className="bom-panel glass-panel">
              <h3 className="panel-title">{lang === 'fa' ? 'لیست اقلام برآوردی مورد نیاز' : 'Recommended Bill of Materials'}</h3>
              <div className="bom-table-wrapper">
                <table className="bom-table">
                  <thead>
                    <tr>
                      <th align="right">{lang === 'fa' ? 'نام کالا' : 'Item Name'}</th>
                      <th align="center">{lang === 'fa' ? 'تعداد' : 'Qty'}</th>
                      <th align="left">{lang === 'fa' ? 'قیمت واحد' : 'Unit Price'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {calcResult.bom.map((item, index) => (
                      <tr key={index}>
                        <td align="right" className="bom-item-name">
                          {lang === 'fa' ? item.name : item.enName}
                        </td>
                        <td align="center" className="bom-item-qty en-text">
                          {item.qty} {lang === 'fa' ? item.unit : item.enUnit}
                        </td>
                        <td align="left" className="bom-item-price en-text">
                          {item.price.toLocaleString()}
                        </td>
                      </tr>
                    ))}
                    {/* Labor Cost Row */}
                    <tr className="labor-row">
                      <td align="right" className="bom-item-name font-italic">
                        {lang === 'fa' ? 'هزینه حفاری، شینه‌بندی و اجرای فنی چاه ارت' : 'Estimated labor, digging & installation'}
                      </td>
                      <td align="center" className="bom-item-qty">
                        -
                      </td>
                      <td align="left" className="bom-item-price en-text">
                        {calcResult.laborCost.toLocaleString()}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Total Summary */}
              <div className="bom-total-summary">
                <div className="summary-row">
                  <span>{lang === 'fa' ? 'مجموع مواد خام:' : 'Material Total:'}</span>
                  <span className="en-text">{calcResult.materialCost.toLocaleString()} {lang === 'fa' ? 'تومان' : 'IRT'}</span>
                </div>
                <div className="summary-row">
                  <span>{lang === 'fa' ? 'هزینه اجرای کارگزاری فنی:' : 'Labor Total:'}</span>
                  <span className="en-text">{calcResult.laborCost.toLocaleString()} {lang === 'fa' ? 'تومان' : 'IRT'}</span>
                </div>
                <div className="summary-row grand-total">
                  <span>{lang === 'fa' ? 'برآورد نهایی کل پروژه:' : 'Grand Total Estimated:'}</span>
                  <span className="en-text">{calcResult.totalCost.toLocaleString()} {lang === 'fa' ? 'تومان' : 'IRT'}</span>
                </div>

                <div className="bom-actions">
                  <button 
                    onClick={handleAddBOMToCartProp}
                    className="btn btn-primary btn-add-bom-cart"
                  >
                    <ShoppingCart size={16} />
                    <span>{lang === 'fa' ? 'افزودن لیست اقلام به سبد خرید' : 'Add BOM to Cart'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Informative advice */}
        <div className="calc-info-footer glass-panel">
          <Lightbulb size={24} className="lightbulb-icon" />
          <div>
            <h4>{lang === 'fa' ? 'نکات مهندسی در اجرای سیستم زمین الکتریکی' : 'Engineering Guidance for Earthing'}</h4>
            <p>
              {lang === 'fa'
                ? 'مقاومت نهایی چاه ارت نه تنها به عمق، بلکه به میزان رطوبت خاک و نوع بنتونیت کاهنده بستگی دارد. در زمین‌های سنگی حفر چاه ارت عمیق بسیار هزینه‌بر است؛ لذا استفاده از سیستم‌های سطحی چند شاخه‌ای با هادی مس توصیه می‌شود. تاییدیه نهایی چاه ارت توسط بازرس اداره کار الزامی است.'
                : 'Final grounding resistance depends heavily on soil moisture, chemical composition, and bentonite compaction. In rocky terrain, drilling deep wells is expensive, and multi-rod surface nets or mesh grids are recommended. Standard compliance certificates require professional test validation.'}
            </p>
          </div>
        </div>

      </div>

      <style>{`
        .calculator-section {
          padding: 40px 0 80px;
        }

        .calc-header {
          margin-bottom: 40px;
          text-align: right;
        }

        .calc-subtitle {
          font-size: 1rem;
          color: var(--text-secondary);
          margin-top: 8px;
        }

        .calc-grid {
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          gap: 32px;
          align-items: start;
        }

        .panel-title {
          font-size: 1.15rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 24px;
          padding-bottom: 12px;
          border-bottom: 1px solid var(--border-color);
          color: var(--text-primary);
        }

        .calc-inputs {
          padding: 28px;
        }

        .radio-tile-group {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .radio-tile-label {
          display: flex;
          border: 1px solid var(--border-color);
          border-radius: 10px;
          padding: 14px;
          cursor: pointer;
          transition: all var(--transition-fast);
          background: rgba(255,255,255,0.01);
        }

        .radio-tile-label:hover {
          border-color: var(--accent-copper-glow);
          background: rgba(249, 115, 22, 0.02);
        }

        .radio-tile-label.active {
          border-color: var(--accent-copper);
          background: rgba(249, 115, 22, 0.05);
          box-shadow: 0 4px 12px var(--accent-copper-glow);
        }

        .hidden-radio {
          display: none;
        }

        .tile-content {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .tile-title {
          font-weight: 700;
          font-size: 0.95rem;
          color: var(--text-primary);
        }

        .tile-desc {
          font-size: 0.75rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        .soil-helper-desc {
          font-size: 0.8rem;
          color: var(--text-muted);
          margin-top: 6px;
        }

        /* Slider */
        .slider-wrapper {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .calc-range-slider {
          -webkit-appearance: none;
          width: 100%;
          height: 6px;
          border-radius: 3px;
          background: var(--bg-tertiary);
          outline: none;
        }

        .calc-range-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: var(--accent-copper);
          cursor: pointer;
          box-shadow: 0 0 10px var(--accent-copper-glow);
          transition: transform var(--transition-fast);
        }

        .calc-range-slider::-webkit-slider-thumb:hover {
          transform: scale(1.2);
        }

        .slider-minmax {
          display: flex;
          justify-content: space-between;
          font-size: 0.75rem;
          color: var(--text-muted);
          font-family: var(--font-en);
        }

        /* Toggle switches */
        .btn-group-toggle {
          display: flex;
          border: 1px solid var(--border-color);
          background: var(--bg-tertiary);
          border-radius: 10px;
          padding: 3px;
          gap: 4px;
        }

        .toggle-option {
          flex: 1;
          padding: 10px;
          border-radius: 8px;
          border: none;
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--text-secondary);
          transition: all var(--transition-fast);
        }

        .toggle-option.active {
          background: var(--accent-copper);
          color: #ffffff;
          font-weight: bold;
        }

        /* Results Panel styling */
        .calc-results {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .gauge-panel {
          padding: 24px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .gauge-lbl {
          font-size: 0.95rem;
          color: var(--text-secondary);
          font-weight: 500;
        }

        .gauge-value {
          font-size: 3rem;
          font-weight: 900;
          font-family: var(--font-en);
          line-height: 1.2;
          margin: 12px 0;
        }

        .gauge-unit {
          font-size: 1.25rem;
          font-weight: 700;
        }

        .status-badge {
          display: inline-flex;
          padding: 6px 14px;
          border-radius: 9999px;
          font-size: 0.8rem;
          font-weight: 700;
          margin-bottom: 12px;
        }

        .status-desc {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        /* BOM list table */
        .bom-panel {
          padding: 28px;
        }

        .bom-table-wrapper {
          overflow-x: auto;
          margin-bottom: 24px;
          border-bottom: 1px solid var(--border-color);
        }

        .bom-table {
          width: 100%;
          border-collapse: collapse;
        }

        .bom-table th {
          padding: 10px 0;
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--text-muted);
          border-bottom: 1.5px solid var(--border-color);
          text-transform: uppercase;
        }

        .bom-table td {
          padding: 12px 0;
          font-size: 0.85rem;
          border-bottom: 1px solid var(--border-color);
        }

        .bom-item-name {
          color: var(--text-primary);
          font-weight: 500;
          max-width: 260px;
          line-height: 1.4;
        }

        .bom-item-qty {
          color: var(--text-secondary);
        }

        .bom-item-price {
          color: var(--text-secondary);
        }

        .labor-row td {
          color: var(--text-muted);
          border-bottom: none;
        }

        .font-italic {
          font-style: italic;
        }

        /* BOM totals */
        .bom-total-summary {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .summary-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.9rem;
          color: var(--text-secondary);
        }

        .grand-total {
          border-top: 1.5px dashed var(--border-color);
          padding-top: 14px;
          font-weight: 800;
          font-size: 1.15rem;
          color: var(--accent-copper);
        }

        .bom-actions {
          margin-top: 16px;
        }

        .btn-add-bom-cart {
          width: 100%;
          padding: 14px;
          font-weight: bold;
        }

        /* Engineering Advice Box */
        .calc-info-footer {
          margin-top: 32px;
          padding: 24px;
          display: flex;
          gap: 20px;
          align-items: start;
        }

        .lightbulb-icon {
          color: var(--accent-gold);
          flex-shrink: 0;
          margin-top: 3px;
        }

        .calc-info-footer h4 {
          font-size: 1rem;
          font-weight: 700;
          margin-bottom: 6px;
          color: var(--text-primary);
        }

        .calc-info-footer p {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.7;
        }

        /* Direction specific settings */
        [dir="ltr"] .calc-header {
          text-align: left;
        }

        [dir="ltr"] .bom-item-name {
          text-align: left;
        }

        [dir="ltr"] .bom-item-price {
          text-align: right;
        }

        @media (max-width: 992px) {
          .calc-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}

export default Calculator;

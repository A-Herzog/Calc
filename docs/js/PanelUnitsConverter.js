/*
Copyright 2024 Alexander Herzog

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
*/

export {getConvertData, convertValue, UnitsConverterPanel};

import {Panel} from './Panel.js';
import {getFloat, formatNumberMax} from './NumberTools.js';
import {language} from './Language.js';


/* Special convert functions */

function warpToLightSpeed(x) {
  if (x<=0) return 0;
  return x**((10/3) / (1 - (x/10)**(( 91.28 / (10-x)**0.27))));
}

function lightSpeedToWarp(x) {
  if (x<=0) return 0;

  let w1=0;
  let w2=9.9999;
  while (w2-w1>0.000000001) {
    const w=(w1+w2)/2;
    const l=warpToLightSpeed(w);
    if (l>x) w2=w; else w1=w;
  }
  return Math.round((w1+w2)/2*1000000000)/1000000000;
}

function warpTokmh(x) {
  return warpToLightSpeed(x)*3.6*299792458;
}

function kmhToWarp(x) {
  return lightSpeedToWarp(x/(3.6*299792458));
}


/* Convert records */

const convertDataLength=[];
const convertDataArea=[];
const convertDataVolume=[];
const convertDataVelocity=[];
const convertDataPower=[];
const convertDataEnergy=[];
const convertDataTemperature=[];
const convertDataPressure=[];
const convertDataWeightAndMass=[];
const convertDataAngle=[];
const convertDataTime=[];
const convertDataFuelConsumption=[];

const convertDataAll=[
  convertDataLength,
  convertDataArea,
  convertDataVolume,
  convertDataVelocity,
  convertDataPower,
  convertDataEnergy,
  convertDataTemperature,
  convertDataPressure,
  convertDataWeightAndMass,
  convertDataAngle,
  convertDataTime,
  convertDataFuelConsumption
];

function initConverter() {
  if (convertDataLength.length>0) return;

  convertDataLength.push(...[
    {name: language.units.lengthMeters, unit: "m", initialValue: 1},
    {name: language.units.lengthDecimeters, unit: "dm", factor: 1/10},
    {name: language.units.lengthCentimeters, unit: "cm", factor: 1/100},
    {name: language.units.lengthMillimeters, unit: "mm", factor: 1/1000},
    {name: language.units.lengthKilometers, unit: "km", factor: 1000},
    {name: language.units.lengthMiles, unit: "miles", factor: 1609.344, wiki: language.units.lengthMiles},
    {name: language.units.lengthYards, unit: "yd", factor: 0.3048*3, wiki: language.units.lengthYardsWiki},
    {name: language.units.lengthAngstroem, unit: '\u212B', factor: 1E-10, wiki: language.units.lengthAngstroemWiki, moreNames: ["Angström","Angstroem"]},
    {name: language.units.lengthFeet, unit: 'ft', factor: 0.3048, wiki: language.units.lengthFeetWiki},
    {name: language.units.lengthInch, unit: 'in', factor: 0.0254, wiki: language.units.lengthInchWiki, moreNames: ["inch","Zoll"]},
    {name: language.units.lengthSeaMiles, unit: "sm", factor: 1852, wiki: language.units.lengthSeaMilesWiki, moreNames: ["Seemeilen","Sea miles","Nautical miles"]},
    {name: language.units.lengthPoints, unit: "pt" , factor: 1/72.27*0.0254, wiki: language.units.lengthPointsWiki, moreNames: ["Punkte","Punkt","Point","Points"]},
    {name: language.units.lengthParsec, unit: "pc", factor: 3.09E16, wiki: language.units.lengthParsecWiki},
    {name: language.units.lengthAE, unit: "AE", factor: 149597870700, wiki: language.units.lengthAEWiki},
    {name: language.units.lengthLightSeconds, factor: 299792458, wiki: language.units.lengthLightSecondsWiki},
    {name: language.units.lengthLightYears, factor: 299792458*86400*365.2425, wiki: language.units.lengthLightYearsWiki},
    {name: language.units.lengthKlafter, factor: 0.3048*6, wiki: language.units.lengthKlafterWiki},
    {name: language.units.lengthLachter, unit: "Ltr", factor: 1.9238, wiki: language.units.lengthLachterWiki, info: language.units.lengthLachterInfo},
    {name: language.units.lengthHairWidth, factor: 79/1000_000, wiki: language.units.lengthHairWidthWiki}
  ]);

  convertDataArea.push(...[
    {name: language.units.areaSquaremeters, unit: "m<sup>2</sup>", initialValue: 1, moreNames: ["m2","qm","m²"]},
    {name: language.units.areaSquaremillimeters, unit: "mm<sup>2</sup>", factor: 0.000001, moreNames: ["mm2","qmm","mm²"]},
    {name: language.units.areaSquarekilometers, unit: "km<sup>2</sup>", factor: 1000000, moreNames: ["km2","qkm","km²"]},
    {name: language.units.areaSquareInch, unit: "in<sup>2</sup>", factor: 0.00064516, wiki: language.units.lengthInchWiki, moreNames: ["inch2","Zoll2", "inch²", "Zoll²"]},
    {name: language.units.areaSquareFeet, unit: "ft<sup>2</sup>", factor: 0.092903, wiki: language.units.lengthFeetWiki},
    {name: language.units.areaHektar, unit: "ha", factor: 10000, wiki: language.units.areaHektarWiki},
    {name: language.units.areaAr, unit: "a", factor: 100, wiki: language.units.areaArWiki},
    {name: language.units.areaMorgen, unit: "mg", factor: 2500, wiki: language.units.areaMorgenWiki},
    {name: language.units.areaSoccerFields, factor: 7140, wiki: language.units.areaSoccerFieldsWiki, moreNames: ["Fußballfeld"]},
    {name: language.units.areaSaarland, factor: 1000000*2569.69, wiki: language.units.areaSaarlandWiki},
    {name: language.units.areaGermany, factor: 1000000*357684, wiki: language.units.areaGermanyWiki}
  ]);

  convertDataVolume.push(...[
    {name: language.units.volumeCubicMeters, unit: "m<sup>3</sup>", initialValue: 1, moreNames: ["m3","m³"]},
    {name: language.units.volumeCubikMillimeters, unit: "mm<sup>3</sup>", calcToBase: x=>x/1E9, calcFromBase: x=>x*1E9, moreNames: ["mm3","mm³"]},
    {name: language.units.volumeCubikKilometers, unit: "km<sup>3</sup>", calcToBase: x=>x*1E9, calcFromBase: x=>x/1E9, moreNames: ["km3","km³"]},
    {name: language.units.volumeLiters, unit: "l", factor: 1/1000},
    {name: language.units.volumeGalons, unit: "gal" ,factor: 0.0037854111013237, wiki: language.units.volumeGalonsWiki, moreNames: ["Galone"]},
    {name: language.units.volumeBarrels ,factor: 0.15898728912522, wiki: language.units.volumeBarrelsWiki},
    {name: language.units.volumePints, unit: "pt", factor: 480/1000000, wiki: language.units.volumePintsWiki},
    {name: language.units.volumeOkerReservoirs ,factor: 46850000, wiki: language.units.volumeOkerReservoirsWiki, moreNames: ["Okerstausee","Okertalsperre","Okertalsperren"]},
    {name: language.units.volumeCups, factor: 0.24, wiki: language.units.volumeCupsWiki, moreNames: ["Tasse"]},
    {name: language.units.volumeTeaspoons, factor: 1/202884.1, wiki: language.units.volumeTeaspoonsWiki},
    {name: language.units.volumeTablespoons, factor: 1/67628.04, wiki: language.units.volumeTablespoonsWiki}
  ]);

  convertDataVelocity.push(...[
    {name: language.units.velocityKmh, unit: "km/h", initialValue: 1, moreNames: ["kmh"]},
    {name: language.units.velocityMs, unit: language.units.velocityMsUnit, factor: 3.6, moreNames: ["ms"]},
    {name: language.units.velocityMih, unit: "miles/h", factor: 1.609344, moreNames: ["mih","mi/h"]},
    {name: language.units.velocityKnots, unit: language.units.velocityKnotsUnit, factor: 1.852, wiki: language.units.velocityKnotsWiki},
    {name: language.units.velocityFeetPerSecond, unit: "ft/sec", factor: 1/0.911344416},
    {name: language.units.velocityMach, unit: "Mach", factor: 1236, wiki: language.units.velocityMachWiki},
    {name: language.units.velocityLightspeed, factor: 3.6*299792458, wiki: language.units.velocityLightspeedWiki},
    {name: language.units.velocityWarpFactor, calcToBase: x=>warpTokmh(x), calcFromBase: x=>kmhToWarp(x), wiki: language.units.velocityWarpFactorWiki,moreNames: ["Warpfaktor","Warp"]}
  ]);

  convertDataPower.push(...[
    {name: language.units.powerW, unit: "W", initialValue: 1, wiki: language.units.powerWWiki},
    {name: language.units.powerPS, unit: language.units.powerPSUnit, factor: 735.49875, wiki: language.units.powerPSWiki, moreNames: ["PS"]},
  ]);

  convertDataEnergy.push(...[
    {name: language.units.energyJoule, unit: "J", initialValue: 1},
    {name: language.units.energyWh, unit: "Wh", factor: 3600},
    {name: language.units.energyWs, unit: "Ws", factor: 1},
    {name: language.units.energyCal, unit: "cal", factor: 180/43, wiki: language.units.energyCalWiki},
    {name: language.units.energyEV, unit: "eV", factor: 1.602176634E-19, wiki: language.units.energyEVWiki},
    {name: language.units.energyNm, unit: "Nm", factor: 1},
    {name: language.units.energySKE, unit: "SKE", factor:  29307600, wiki: language.units.energySKEWiki},
    {name: language.units.energyBTU, unit: "BTU", factor: 1055.05585262, wiki: language.units.energyBTUWiki}
  ]);

  convertDataTemperature.push(...[
    {name: language.units.temperatureCelsius, unit: "°C", initialValue: 20, wiki: language.units.temperatureCelsiusWiki},
    {name: language.units.temperatureFahrenheit, unit: "°F", calcToBase: x=>(x-32)*5/9 , calcFromBase: x=>x*9/5+32, wiki: language.units.temperatureFahrenheitWiki},
    {name: language.units.temperatureKelvin, unit: "K", calcToBase: x=>x-273.15, calcFromBase: x=>x+273.15, wiki: language.units.temperatureKelvinWiki}
  ]);

  convertDataPressure.push(...[
    {name: language.units.pressurePa, unit: "Pa", initialValue: 101300},
    {name: language.units.pressurehPa, unit: "hPa", factor: 100},
    {name: language.units.pressuremBar, unit: "mBar", factor: 100},
    {name: language.units.pressureBar, unit: "Bar", factor: 100000},
    {name: language.units.pressuremmHg, unit: "mmHg", factor: 101325/760, wiki: language.units.pressuremmHgWiki},
    {name: language.units.pressureATM, unit: "atm", factor: 1.0133E5, wiki: language.units.pressureATMWiki},
    {name: language.units.pressurePSI, unit: "psi", factor: 6894.8, wiki: language.units.pressurePSIWiki},
    {name: language.units.pressureTorr, unit: "Torr", factor: 1/0.00750061683, wiki: language.units.pressureTorrWiki}
  ]);

  convertDataWeightAndMass.push(...[
    {name: language.units.WeightAndMassKilogramm, unit: "kg", initialValue: 1},
    {name: language.units.WeightAndMassGramm, unit: "g", factor: 1/1000},
    {name: language.units.WeightAndMassPfund, factor: 1/2},
    {name: language.units.WeightAndMassZentner, factor: 50},
    {name: language.units.WeightAndMassTons, unit: "t", factor: 1000, moreNames: ["Tonne"]},
    {name: language.units.WeightAndMassNewton, unit: "N" ,factor: 0.10197160050137, wiki: language.units.WeightAndMassNewtonWiki},
    {name: language.units.WeightAndMassPound ,factor: 0.37324170498304, wiki: language.units.WeightAndMassPoundWiki},
    {name: language.units.WeightAndMassOunces, factor: 0.031103473480401, wiki: language.units.WeightAndMassOuncesWiki, moreNames: ["Unze"]},
    {name: language.units.WeightAndMassCarat, factor: 0.2/1000, wiki: language.units.WeightAndMassCaratWiki},
    {name: language.units.WeightAndMassDalton, unit: "Dalton", factor: 1.66053906892E-27 , wiki: "1.66053906892(52)e-27 "}
  ]);

  convertDataAngle.push(...[
    {name: language.units.angleDEG, unit: '° DEG', initialValue: 360, wiki: language.units.angleDEGWiki, moreNames: ["DEG"]},
    {name: language.units.angleRAD, unit: "RAD", factor: 180/Math.PI, wiki: language.units.angleRADWiki},
    {name: language.units.angleMRAD, unit: "mRAD", factor: 180/Math.PI/1000},
    {name: language.units.angleGON, unit: "gon", factor: 360/400, wiki: language.units.angleGONWiki, moreNames: ["GRAD"]},
    {name: language.units.angleFullCircle, factor: 360},
    {name: language.units.angleArcMinute, factor: 1/60, wiki: language.units.angleArcMinuteWiki},
    {name: language.units.angleArcSecond, factor: 1/3600, wiki: language.units.angleArcSecondWiki},
  ]);

  convertDataTime.push(...[
    {name: language.units.timeSeconds, unit: "s", initialValue: 1, moreNames: ["Second","Sekunde","sec"]},
    {name: language.units.timeMinutes, unit: "min", factor: 60, moreNames: ["Minute","min"]},
    {name: language.units.timeHours, unit: "h", factor: 3600, moreNames: ["Hour","Stunde","Std"]},
    {name: language.units.timeDays, unit: "d", factor: 86400, moreNames: ["Day","Tag"]},
    {name: language.units.timeWeeks, unit: "w", factor: 604800, moreNames: ["Week","Woche"]},
    {name: language.units.timeYears, unit: "a", factor: 86400*365.2425, moreNames: ["Year","Jahr"]},
    {name: language.units.timeDecades, unit: "dec", factor: 86400*365.2425*10, moreNames: ["Decade","Jahrzehnt"]},
    {name: language.units.timeCenturies, unit: "cent", factor: 86400*365.2425*100, moreNames: ["Century","Jahrhundert"]},
    {name: language.units.timeMillennia, unit: "mill", factor: 86400*365.2425*1000, moreNames: ["Millennia","Jahrtausend"]},
    {name: language.units.timeMilliSeconds, unit: "ms", calcToBase: x=>x/1E3, calcFromBase: x=>x*1E3, moreNames: ["Millisecond","Millisekunde"]},
    {name: language.units.timeMicroSeconds, unit: "µs", calcToBase: x=>x/1E6, calcFromBase: x=>x*1E6, moreNames: ["Microsecond","Mikrosekunde"]},
    {name: language.units.timeNanoSeconds, unit: "ns", calcToBase: x=>x/1E9, calcFromBase: x=>x*1E9, moreNames: ["Nanosecond","Nanosekunde"]},
    {name: language.units.timePicoSeconds, unit: "ps", calcToBase: x=>x/1E12, calcFromBase: x=>x*1E12, moreNames: ["Picosecond","Pikosekunde"]},
    {name: language.units.timeFemtoSeconds, unit: "fs", calcToBase: x=>x/1E15, calcFromBase: x=>x*1E15, moreNames: ["Femtosecond","Femtosekunde"]},
    {name: language.units.timeAttoSeconds, unit: "as", calcToBase: x=>x/1E18, calcFromBase: x=>x*1E18, moreNames: ["Attosecond","Attosekunde"]},
    {name: language.units.timeZeptoSeconds, unit: "zs", calcToBase: x=>x/1E21, calcFromBase: x=>x*1E21, moreNames: ["Zeptosecond","Zeptosekunde"]},
    {name: language.units.timeYoctoSeconds, unit: "ys", calcToBase: x=>x/1E24, calcFromBase: x=>x*1E24, moreNames: ["Yoctosecond","Yoctosekunde"]}
  ]);

  convertDataFuelConsumption.push(...[
    {name: language.units.fuelConsumptionLiterPer100km, unit: "l/(100km)", initialValue: 10},
    {name: language.units.fuelConsumptionKmPerLiter, unit: "km/l", calcToBase: x=>100/x, calcFromBase: x=>100/x},
    {name: language.units.fuelConsumptionMPG, unit: "MPG", calcToBase: x=>235.214583333333/x, calcFromBase: x=>235.214583333333/x}
  ]);
}

function convertValue(value, oldUnit, newUnit) {
  if (oldUnit==newUnit) return value;
  if (isNaN(value) || value===null) return value;

  if (oldUnit.factor) value=value*oldUnit.factor;
  if (oldUnit.calcToBase) value=oldUnit.calcToBase(value);

  if (newUnit.factor) value=value/newUnit.factor;
  if (newUnit.calcFromBase) value=newUnit.calcFromBase(value);

  return value;
}

function getConvertData() {
  initConverter();
  return convertDataAll;
}


/**
 * Units converter panel
 * @see Panel
 */
class UnitsConverterPanel extends Panel {
  #select;
  #options=[];
  #factors=[];

  constructor() {
    super();
  }

  _firstShow() {
    /* Unit type selector */
    const line=this.#addPanel();
    line.className="mb-3";
    const label=document.createElement("label");
    line.appendChild(label);
    label.className="form-label";
    label.innerHTML=language.units.category+":";
    label.style.paddingRight="10px";
    this.#select=document.createElement("select");
    line.appendChild(this.#select);
    this.#select.className="form-select";
    this.#select.onchange=()=>this.#selectPanel();
    this.#select.style.display="inline-block";
    this.#select.style.width="200px";
    label.htmlFor=this.#select.id="unit-converter-select";

    /* Panels */
    initConverter();
    this.#buildUnitsPanel(language.units.length,convertDataLength);
    this.#buildUnitsPanel(language.units.area,convertDataArea);
    this.#buildUnitsPanel(language.units.volume,convertDataVolume);
    this.#buildUnitsPanel(language.units.velocity,convertDataVelocity);
    this.#buildUnitsPanel(language.units.power,convertDataPower);
    this.#buildUnitsPanel(language.units.energy,convertDataEnergy);
    this.#buildUnitsPanel(language.units.temperature,convertDataTemperature);
    this.#buildUnitsPanel(language.units.pressure,convertDataPressure);
    this.#buildUnitsPanel(language.units.WeightAndMass,convertDataWeightAndMass);
    this.#buildUnitsPanel(language.units.angle,convertDataAngle);
    this.#buildUnitsPanel(language.units.time,convertDataTime);
    this.#buildUnitsPanel(language.units.fuelConsumption,convertDataFuelConsumption);

    /* Start */
    this.#selectPanel();
    for (let i=0;i<this.#factors.length;i++) for (let j=0;j<this.#factors[i].length;j++) if (this.#factors[i][j].initialValue) this.#inputChanged(this.#factors[i][j].edit);
  }

  #addPanel() {
    const div=document.createElement("div");
    this._panel.appendChild(div);
    return div;
  }

  #addOption(name, panel) {
    const option=document.createElement("option");
    this.#select.appendChild(option);
    option.value=this.#options.length+1;
    option.selected=(this.#options.length==0);
    option.innerHTML=name;

    this.#options.push(panel);
  }

  #inputIDCounter=0;

  #buildUnitsPanel(name, data) {
    this.#factors.push(data);

    const div=this.#addPanel();
    const table=document.createElement("table");
    div.appendChild(table);

    for (let rec of data) {
      const tr=document.createElement("tr");
      table.appendChild(tr);

      let td;

      tr.appendChild(td=document.createElement("td"));
      const label=document.createElement("label");
      td.appendChild(label);
      label.className="form-label";
      label.innerHTML=rec.name+":";
      label.style.paddingRight="10px";
      if (rec.info) label.title=rec.info;
      if (this._isSmartphone) label.classList.add("small");

      tr.appendChild(td=document.createElement("td"));
      const edit=document.createElement("input");
      rec.edit=edit;
      td.appendChild(edit);
      edit.className="form-control";
      edit.type="text";
      edit.spellcheck=false;
      label.htmlFor=edit.id="unit-converter-input-"+this.#inputIDCounter;
      this.#inputIDCounter++;;
      if (rec.initialValue) edit.value=formatNumberMax(rec.initialValue);
      edit.oninput=()=>this.#inputChanged(edit);

      if (rec.unit || rec.wiki) {
        tr.appendChild(td=document.createElement("td"));
        if (rec.unit) {
          const span=document.createElement("span");
          td.appendChild(span);
          span.innerHTML=rec.unit;
          span.style.paddingLeft="10px";
        }
        if (rec.wiki) {
          let span;
          td.appendChild(span=document.createElement("span"));
          span.className="wikilink_large";
          span.innerHTML="(<a href='"+rec.wiki+"' target='_blank'>Wikipedia</a>)";
          span.style.paddingLeft="10px";
          td.appendChild(span=document.createElement("span"));
          span.className="wikilink_small";
          span.innerHTML="(<a href='"+rec.wiki+"' target='_blank'>Wiki</a>)";
          span.style.paddingLeft="10px";
        }
      }
    }

    this.#addOption(name,div);
  }

  #selectPanel() {
    const index=this.#select.value-1;
    for (let i=0;i<this.#options.length;i++) this.#options[i].style.display=(i==index)?"":"none";
  }

  #inputChanged(edit) {
    for (let units of this.#factors) {
      /* Find record */
      const oldUnit=units.find(unit=>unit.edit==edit);
      if (typeof(oldUnit)=='undefined') continue;

      /* Load changed value */
      let num=getFloat(edit);
      edit.classList.toggle("is-invalid",num==null);

      /* Transform to base unit */
      if (num!=null) {
        if (oldUnit.factor) num=num*oldUnit.factor;
        if (oldUnit.calcToBase) num=oldUnit.calcToBase(num);
      }

      /* Set other input fields */
      for (let unit of units.filter(unit=>unit!=oldUnit)) {
        /* No invalid state on target input elements */
        unit.edit.classList.remove("is-invalid");

        /* No value? */
        if (num==null) {unit.edit.value=""; continue;}

        /* Transform to new unit */
        let targetNum=num;
        if (unit.factor) targetNum=targetNum/unit.factor;
        if (unit.calcFromBase) targetNum=unit.calcFromBase(targetNum);

        /* Set value */
        unit.edit.value=formatNumberMax(targetNum);
      }
    }
  }
}

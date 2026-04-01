import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../navbar/navbar';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [FormsModule, CommonModule, NavbarComponent],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {

  selectedType: string = 'Length';
  selectedOperation: string = 'Convert';

  value1: number = 0;
  value2: number = 0;

  unit1: string = '';
  unit2: string = '';

  result: any = '';

  history: any[] = [];   // ✅ FIXED ERROR

  // ✅ Units Map
  unitsMap: any = {
    Length: ['Meter', 'Centimeter', 'Millimeter', 'Kilometer', 'Inch', 'Feet'],
    Weight: ['Kilogram', 'Gram', 'Milligram'],
    Volume: ['Litre', 'Millilitre'],
    Temperature: ['Celsius', 'Fahrenheit']
  };

  units: string[] = [];

  // ✅ Initialize properly
  ngOnInit() {
    this.loadUnits('Length');
  }

  // ✅ Load Units (IMPORTANT FIX)
  loadUnits(type: string) {
    this.units = [...this.unitsMap[type]]; // 👈 clone array (IMPORTANT)

    if (this.units.length > 0) {
      this.unit1 = this.units[0];
      this.unit2 = this.units[1] || this.units[0];
    }
  }

  // ✅ Change TYPE
  selectType(type: string) {
    this.selectedType = type;

    this.loadUnits(type);   // 👈 FIX

    this.value1 = 0;
    this.value2 = 0;
    this.result = '';
  }

  // ✅ Change OPERATION
  setOperation(op: string) {
    this.selectedOperation = op;
    this.result = '';
  }

  // ✅ MAIN CALCULATION
  calculate() {
    let res: any = '';

    switch (this.selectedOperation) {

      case 'Add':
        res = this.value1 + this.value2;
        break;

      case 'Subtract':
        res = this.value1 - this.value2;
        break;

      case 'Divide':
        res = this.value2 !== 0 ? this.value1 / this.value2 : 'Error';
        break;

      case 'Compare':
        if (this.value1 > this.value2) res = 'Greater';
        else if (this.value1 < this.value2) res = 'Smaller';
        else res = 'Equal';
        break;

      case 'Convert':
        res = this.convertUnits();
        break;
    }

    this.result = res;

    // ✅ Store history
    this.history.unshift({
      operation: this.selectedOperation,
      value1: this.value1,
      unit1: this.unit1,
      value2: this.value2,
      unit2: this.unit2,
      result: res
    });
  }

  // ✅ Conversion logic
  convertUnits() {

    if (this.selectedType === 'Length') {
      if (this.unit1 === 'Meter' && this.unit2 === 'Centimeter') return this.value1 * 100;
      if (this.unit1 === 'Centimeter' && this.unit2 === 'Meter') return this.value1 / 100;
    }

    if (this.selectedType === 'Weight') {
      if (this.unit1 === 'Kilogram' && this.unit2 === 'Gram') return this.value1 * 1000;
      if (this.unit1 === 'Gram' && this.unit2 === 'Kilogram') return this.value1 / 1000;
    }

    if (this.selectedType === 'Volume') {
      if (this.unit1 === 'Litre' && this.unit2 === 'Millilitre') return this.value1 * 1000;
    }

    if (this.selectedType === 'Temperature') {
      if (this.unit1 === 'Celsius' && this.unit2 === 'Fahrenheit') {
        return (this.value1 * 9/5) + 32;
      }
    }

    return this.value1;
  }
}
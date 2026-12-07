---
layout: page
title: Projects
permalink: /projects/
description: Selected work in machine learning, computational physics, and electronics.
nav: true
nav_order: 3
---

## SUSY Signal Classification

I benchmarked classical machine learning models and a PyTorch neural network on 50,000 simulated LHC events to distinguish supersymmetric signals from Standard Model background. The stacking classifier achieved **0.8732 ROC-AUC**, and tuned XGBoost reached **80.0% accuracy**. Missing transverse momentum and the leading lepton's transverse momentum ranked among the most informative features.

[Explore the models, results, and feature analysis on GitHub](https://github.com/AndrewsDuah/SUSY-Classification-)

## Double Pendulum Simulation

I derived the coupled equations of motion and implemented a fourth-order Runge–Kutta solver in Python. I compared trajectories and checked energy conservation over 100-second simulations to see how numerical error and sensitivity to initial conditions shaped the results.

## Dual-Mode Arduino Smart Car

I built a car with autonomous obstacle avoidance and Bluetooth control. An ultrasonic sensor detects nearby obstacles, an L298N driver controls the motors, and an HM-10 module accepts manual commands from the Dabble app.

[Explore the Arduino smart car on GitHub](https://github.com/AndrewsDuah/Car-Project)

## Quantum Calculator

I built a Python and Tkinter app for calculating atomic transitions, nuclear decay and binding energy, de Broglie wavelengths, and thermodynamic quantities. The interface validates inputs and gives users feedback when a value is invalid.

[Explore the Quantum Calculator on GitHub](https://github.com/AndrewsDuah/Quantum-Calculator)

## Arduino Code Generator

I built a Java application that generates Arduino sketches from hardware selections and pin assignments. It checks for pin conflicts and outputs the required libraries, declarations, setup, and loop code.

[Explore the Arduino Code Generator on GitHub](https://github.com/AndrewsDuah/Arduino-Code-Generator-)

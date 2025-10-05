/**
 * Simulation class
 * Purpose: Act as a space for which we can iterate through case data and update the HTML monitor values according to a process
 * Author @NathanPatterson
 * Date created: 2022-07-11
 * Date last motified: 2022-07-18
 */
window.graph = { ecg: {}, spo2: {}, etco2: {} };

class Simulation {
  /**
   * Purpose: Constucts Simulation object
   * Parameters: Case Data <JSON>
   */
  constructor(caseData) {
    this.case = caseData; // Assign case data to the instance of the class
    this.casePos = 0; // What position in the JSON arrays we are at, based on TimeStamp
    this.statElem = [
      // Stat HTML elements for easy access
      document.getElementById("ecg-number"),
      document.getElementById("spo2-number"),
      document.getElementById("etco2-number"),
      document.getElementById("rr-number"),
      document.getElementById("temp-number"),
      document.getElementById("nibp-value1"),
      document.getElementById("nibp-value2"),
      document.getElementById("nibp-value3"),
    ];
    this.stats = [80, 80, 80, 80, 80, 80, 80, 80]; // Stat normal, what it is supposed to be according to case data
    this.mutatedStats = [80, 80, 80, 80, 80, 80, 80, 80]; // Stat after applying modifications
    this.isDead = false; // Is the patient dead
    this.temp = [];

    // ECG Interval Update Factors
    this.slowDownAdjustmentFactor = 0.7; // Example value, needs tuning
    this.speedUpAdjustmentFactor = 0.5; // Example value, needs tuning
    this.minStreamingInterval = 20; // Minimum streaming interval in milliseconds
    this.maxStreamingInterval = 100; // Maximum streaming interval in milliseconds
    this.chartStreamingInterval = 50; // Starting interval
    this.spo2StreamInterval = 400;
    this.spo2StreamIntervalMax = 500;
    this.spo2StreamIntervalMin = 350;
    this.etco2StreamInterval = 400;
    this.etco2StreamIntervalMax = 600;
    this.etco2StreamIntervalMin = 375;

    this.currentHeartRate = 80; // Initial heart rate in BPM
    this.previousHeartRate = 80; // To store the last heart rate
    this.previousSpo2Rate = 80; // To store the last heart rate
    this.previousEtco2Rate = 80; // To store the last heart rate
    this.streamingInterval = 50; // Initial streaming interval in milliseconds
  }
 
  // Adjust BP Based on Heart Rate Changes
  adjustBPBasedOnHR() {
    const heartRateChange = this.stats[0] - this.previousHeartRate;
    // console.log(`Adjusting BP - Current Heart Rate: ${this.stats[0]}, Previous Heart Rate: ${this.previousHeartRate}, Change: ${heartRateChange}`);

    if (heartRateChange > 0) {
      this.stats[5] += 1; // Systolic BP
      this.stats[6] += 1; // Diastolic BP
      this.stats[7] += 1; // MAP
      // console.log("Heart rate increased, BP increased slightly.");
    }
    if (heartRateChange > 0) {
      // console.log("Heart rate increased, BP increased slightly.");
    } else if (heartRateChange < 0) {
      // console.log("Heart rate decreased, BP decreased slightly."); // Check if this logs correctly
      this.stats[5] -= 1;
      this.stats[6] -= 1;
      this.stats[7] -= 1;
    } else {
      console.log("No heart rate change detected.");
    }
 
    this.updateNIBPDisplay();
    this.previousHeartRate = this.stats[0]; // Update for the next cycle
  }

  // Update NIBP Display
  updateNIBPDisplay() {
    // New Code
    document.getElementById("nibp-value1").innerText = this.stats[5]; // Systolic BP
    document.getElementById("nibp-value2").innerText = this.stats[6]; // Diastolic BP
    document.getElementById("nibp-value3").innerText = this.stats[7]; // MAP
  }
 
  // Test to see if BP is decreasing it Heart Beat is lowered.
  /* manualDecreaseHeartRate() {
    this.previousHeartRate = this.stats[0] + 20; // Set a higher previous value
    this.stats[0] -= 10; // Decrease current heart rate by a large amount
    console.log(`Manual Decrease: Heart rate decreased to ${this.stats[0]}`);
    this.adjustBPBasedOnHR();
  } */

  /**
   * Purpose: Calcuates a new streaming interval to the ECG Chart for a change in heart rate every timestamp.
   *          The end goal is to speed up or slow down the chart by an adjustmentFactor for and increase or decrease in heart rate.
   * Parameters: newHeartRate
   */
  adjustChartSpeed(newHeartRate, newSpo2Rate, newEtco2Rate) {
    const heartRateChange = newHeartRate - this.previousHeartRate; // Calculate the change in heart rate
    const spo2RateChange = newSpo2Rate - this.previousSpo2Rate;
    const etco2RateChange = newEtco2Rate - this.previousEtco2Rate;
    // Update the streaming interval based on the change
    if (heartRateChange > 0) {
      this.chartStreamingInterval = Math.max(
        this.chartStreamingInterval -
          heartRateChange * this.speedUpAdjustmentFactor,
        this.minStreamingInterval,
      );
      this.spo2StreamInterval = Math.max(
        this.spo2StreamInterval - spo2RateChange * this.speedUpAdjustmentFactor,
        this.spo2StreamIntervalMin,
      );
      this.etco2StreamInterval = Math.max(
        this.etco2StreamInterval -
          etco2RateChange * this.speedUpAdjustmentFactor,
        this.etco2StreamIntervalMin,
      ); // Heart rate increased, speed up the chart
    } else if (heartRateChange < 0) {
      this.chartStreamingInterval = Math.min(
        this.chartStreamingInterval -
          heartRateChange * this.slowDownAdjustmentFactor,
        this.maxStreamingInterval,
      ); // Heart rate decreased, slow down the chart
      this.spo2StreamInterval = Math.min(
        this.spo2StreamInterval -
          spo2RateChange * this.slowDownAdjustmentFactor,
        this.spo2StreamIntervalMax,
      );
      this.etco2StreamInterval = Math.min(
        this.etco2StreamInterval -
          etco2RateChange * this.speedUpAdjustmentFactor,
        this.etco2StreamIntervalMin,
      );
    }

    this.updateChartDataGeneratorInterval(
      this.chartStreamingInterval,
      this.spo2StreamInterval,
      this.etco2StreamInterval,
    );

    // Update the previous heart rate
    this.previousHeartRate = newHeartRate;
    this.previousSpo2Rate = newSpo2Rate;
    this.previousEtco2Rate = newEtco2Rate;
  }
 
  /**
   * Purpose: To update the setStreamInterval for the data generator at the end of ecg-graph.php
   * Params: newInterval (updated value depending on speed up or slow down of vital stats)
   */
  updateChartDataGeneratorInterval(ecgInterval, spo2Interval, etco2Interval) {
    // Adjust the streaming interval of the data generator
    window.graph.ecg.streamInterval = ecgInterval;
    window.graph.spo2.streamInterval = spo2Interval;
    window.graph.etco2.streamInterval = etco2Interval;
  }

  /**
   * Purpose: Applies a random value to the stat normal to mimic vitals, value will be between -3 and 3
   */
  applyRandom() {
    const value = 0;
    for (let i = 0; i < 8; i++) {
      // Loop through all stats
      if (i != 4) {
        this.mutatedStats[i] += Math.floor(Math.random() * 7 + 0) - 3; // add random number to value, between -3 and 3 inclusivly.
      }
      // console.log(this.mutatedStats);
    }
  }
  /**
   * Purpose: Update the HTML elements for stats
   */
 
  updateMonitors() {
    for (let i = 0; i < 8; i++) {
      // Loop through all stats
      this.statElem[i].innerHTML = `<b> ${this.mutatedStats[i]} </b>`; // update all stat elements
    }
  }

  /**
   * Purpose: Update stat values of the simulation, change base values if timestamp is reached in case data
   * Parameters: Time <int> (Will be in seconds elapse format i.e time = 180, meaning 3 minutes )
   */
  iterate(time) {
    if (this.case && this.case.timeStamp) {
      if (!Array.isArray(this.case.timeStamp)) {
        this.case.timeStamp = JSON.parse(this.case.timeStamp);
      }
      const timeStamp = this.case.timeStamp[this.casePos]; // Retrieved timestamp from case data
      if (timeStamp == time) {
        const statPrev = this.stats[0];

        // Update stat normal when there is a match
        this.stats[0] = this.case.heartRate[this.casePos];
        this.stats[1] = this.case.SpO2[this.casePos];
        this.stats[2] = 20;
        this.stats[3] = this.case.respiratoryRate[this.casePos];
        this.stats[4] = this.case.tempurature[this.casePos];
        this.stats[5] = this.case.bloodPressure[this.casePos][0];
        this.stats[6] = this.case.bloodPressure[this.casePos][1];
        this.stats[7] = this.case.bloodPressure[this.casePos][2];


        // Adjust BP based on heart rate change
        this.adjustBPBasedOnHR();
 
        this.previousHeartRate = statPrev;

        if (statPrev !== 80) {
          this.adjustChartSpeed(this.stats[0], this.stats[1], this.stats[3]);
        }

        // Track previous heart rate.
        if (this.casePos > 0) {
          this.previousHeartRate = this.case.heartRate[this.casePos - 1];
        }

        // Now adjust the chart speed based on the new heart rate.

        // Log for testing purposes
        console.log(
          `Match: Time - ${timeStamp} ; Ecg - ${this.stats[0]} ; SpO2 - ${this.stats[1]} ; EtC02 - ${this.stats[2]} ; RespRate - ${this.stats[3]} ; Tempurature - ${this.stats[4]} ; nibp 1 - ${this.stats[5]} ; nibp 2 - ${this.stats[6]} ; nibp 3 - ${this.stats[7]}`,
        );
        this.casePos += 1; // Increment case position by one when we get a match
      }
 
      for (let i = 0; i < 8; i++) {
        this.mutatedStats[i] = this.stats[i]; // ensure that the mutated stats are equal to the base stats before performing operations
      }
    } else {
      console.log("Missing or invalid case data");
    }
  }

  /**
   * Purpose: Apply event object to the stats of the simulation
   * Parameters: Event object <DrufEvent>
   * Returns: False if there is an issue, True if no issues encountered
   */
  applyIntervention(event) {
    // pass an event
    // First we find the stat.
    let statIndex = 0;
    let isNibp = false;

    // This should isolate what stat is to be effected
    switch (event.getStat()) {
      case "ecg":
        statIndex = 0;
        break;
      case "sp02":
        statIndex = 1;
        break;
      case "etco2":
        statIndex = 2;
        break;
      case "resp":
        statIndex = 3;
        break;
      case "temp":
        statIndex = 4;
        break;
      case "nibp":
        statIndex = 5;
        isNibp = true;
        break;
      default:
        return false;
    }

    // Apply change based on the Event operation
    switch (event.getOperation()) {
      case "SET":
        this.mutatedStats[statIndex] = event.getValue();
        if (isNibp) {
          this.mutatedStats[statIndex + 1] = event.getValue();
          this.mutatedStats[statIndex + 2] = event.getValue();
        }
        break;
      case "MUL":
        this.mutatedStats[statIndex] *= event.getValue();
        if (isNibp) {
          this.mutatedStats[statIndex + 1] *= event.getValue();
          this.mutatedStats[statIndex + 2] *= event.getValue();
        }
        break;
      case "ADD":
        this.mutatedStats[statIndex] += event.getValue();
        if (isNibp) {
          this.mutatedStats[statIndex + 1] += event.getValue();
          this.mutatedStats[statIndex + 2] += event.getValue();
        }
        break;
      case "SUB":
        this.mutatedStats[statIndex] -= event.getValue();
        if (isNibp) {
          this.mutatedStats[statIndex + 1] -= event.getValue();
          this.mutatedStats[statIndex + 2] -= event.getValue();
        }
        break;
      default:
        return false;
    }

    // Adjust speed
    if (statIndex === 0) {
      this.previousHeartRate = this.case.heartRate[this.casePos - 1];
      this.adjustChartSpeed(
        this.mutatedStats[0],
        this.mutatedStats[1],
        this.mutatedStats[3],
      );
    }
 
    return true;
  }
 
  setDrugAndDose(drug, dose) {
      // Assign the passed drug and dose to global variables
      selectedDrug = drug;
      selectedDose = dose;
 
      // Log to verify values (for testing/debugging)
      console.log("Selected Drug:", selectedDrug);
      console.log("Selected Dose:", selectedDose);
  }
 

  /* Checks all the vitals at time increments to check if the patient is dead */
  checkDeath(time) {
      if (this.mutatedStats[1] < 85) {
        this.killPatient(null, null, time, "SPO2 below 85%");
        return true;
      } else if (this.mutatedStats[2] > 70) {
        this.killPatient(null, null, time, "ETCO2 above 70");
        return true;
      } else if (this.mutatedStats[3] < 6) {
        this.killPatient(null, null, time, "Respiration rate fell below 6");
        return true;
      } else if (this.mutatedStats[0] < 70) {
        this.killPatient(null, null, time, "Heart Rate below 70 bpm");
        return true;
      } else if (this.mutatedStats[4] < 35.9) {
        this.killPatient(null, null, time, "Temperature below 35.9");
        return true;
      } else if (this.mutatedStats[5] < 65 || this.mutatedStats[6] < 24 || this.mutatedStats[7] < 50) {
        this.killPatient(null, null, time, "NIBP levels critical");
        return true;
      }
      return false;
    }

  /* Patient death message */
  killPatient(drug, dose, time, msg = "") {
    this.isDead = true;
    let deathMessage = `Cause: ${msg}.`;
    let timerInterval;
    Swal.fire({
      title: "The Patient has died",
      html: `
        ${deathMessage}\n
        The simulation has been finished.
        <br><b>Remaining time: 5000</b>
      `,
      timer: 5000,
      timerProgressBar: true,
      didOpen: () => {
        Swal.showLoading();
        const b = Swal.getHtmlContainer().querySelector("b"); // Locate the <b> tag
        let remainingTime = 5000; // Initialize timer
        timerInterval = setInterval(() => {
          remainingTime -= 100; // Decrease time by 100ms
          if (b) {
            b.textContent = `Remaining time: ${remainingTime / 1000}s`; // Update content
          }
        }, 100);
      },
      willClose: () => {
        clearInterval(timerInterval); // Stop the timer on close
      },
    }).then((result) => {
      /* Read more about handling dismissals below */
      if (result.dismiss === Swal.DismissReason.timer) {
      }
    });
 
    clearInterval(timerInterval);
    this.Simulation = null;
   
    document.querySelector("#minutes").innerHTML = "00";
    document.querySelector("#seconds").innerHTML = "00";

    // pause graphs on simulation end
    const ECGGraph = document.querySelector("#bpm-monitor video");
    const SpO2Graph = document.querySelector("#spo2-monitor video");
    const EtCO2Graph = document.querySelector("#etco2-monitor video");
  }

  /* Patient death check */
  isPatientDead() {
    return this.isDead;
  }
}

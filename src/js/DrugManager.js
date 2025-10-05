/**
 * DrugManager class
 * Purpose: Act as the highest level class in the sim, it is responsible for tracking, creating, and applying DrugEvents;
 ** Aswell as iterating through the Simulation
 * Author @NathanPatterson
 * Date created: 2022-07-11
 * Date last motified: 2022-07-18
 */

let counter = 0;

class DrugManager{
    /**
     * Purpose: Constucts DrugManager object sets up an empty array called eventlist,
     * sets a reference to the simulation object, and sets a counter HydroCounter to 0.
     *
     * Parameters: Simulation object <Simulation>
     */
    constructor(simSpace){
        this.eventlist = new Array();
        this.simulation = simSpace;
        this.HydroCounter = 0;      //hydromorphone counter
        this.isDead = false;
        this.drugs = [
            { name: 'Propofol', overdoseThreshold: 10 },
            { name: 'Hydromorphone', overdoseThreshold: "0.25mg/kg" },
            { name: 'Isoflurane', overdoseThreshold: "5.0%" },
            { name: 'IVCrystalloidFluidBolus', overdoseThreshold: 1000 },
          ];
    }

    // Method to check if a drug overdose has occurred
    checkDrugOverdose(drug, dosage) {
        console.log(`Checking overdose for drug: ${drug.name}, dosage: ${dosage}`);
        setDrugAndDose(drug, dosage);
        // If the patient is already dead, skip further checks
        if (this.isDead){
            console.log("Patient already died skipping check.");
            return;
        }
        console.log(dosage, drug.overdoseThreshold)
        if (drug.name === "Hydromorphone" && dosage === "0.05mg/kg"){

          counter++;
          console.log(`count = ${counter}`);
          if (counter > 4){
            this.isDead = true;
            this.killPatient(drug, dosage);
          }
        }

        if (dosage >= drug.overdoseThreshold) {
            this.isDead = true;
            this.killPatient(drug, dosage);
        }

        console.log("Updated Drug:", selectedDrug);
        console.log("Updated Dose:", selectedDose);
    }

        // Overdose thresholds for specific drugs
    Propofol(dosage) {
        this.checkDrugOverdose("Propofol", dosage);
    }

    Isoflurane(dosage) {
        this.checkDrugOverdose("Isoflurane", dosage);
    }

    HydromorphoneIV(dosage) {
        this.checkDrugOverdose("HydromorphoneIV", dosage);
    }

    IVCrystalloidFluidBolus(dosage) {
        this.checkDrugOverdose("IVCrystalloidFluidBolus", dosage);
    }
    
    // Method to handle patient death notification
    killPatient(drug, dose, msg=''){
        this.isDead = true;
        console.log("Patient has died... It was going so well : " + msg );
        setDrugAndDose(drug, dose);
        // Create a detailed message
        drug = selectedDrug
        dose = selectedDose
        const deathMessage = msg ? `Cause: ${msg}` : `due to ${drug} of amount ${dose}`;
        let timerInterval
        Swal.fire({
          title: "The Patient has died",
          html: `
            ${deathMessage} 
            The simulation has been finished. 
            <br><b>Remaining time: 5000</b>
          `,
          timer: 5000,
          timerProgressBar: true,
          didOpen: () => {
            Swal.showLoading();
            const b = Swal.getHtmlContainer().querySelector('b'); // Locate the <b> tag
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
          }
        });

        clearInterval(timerInterval);
        this.simulation = null;
        // drugMngr = null;
    }

  /**
   * Insert Drug methods here
   *
   *
   */

  // 1/4 dose
  // ECG -5
  // RR -5

  // 1/3 dose
  // ECG -5
  // RR -5

  // full volume
  // ECG - (10-15)
  // RR (supposed to be under SPO2)  = apnea (stop breathing)

  propofulBolus(currTime, dose) {
    // assuming for now that dose is a string
    const timeLasting = Math.floor(Math.random() * 30 + 0) + 30; // Generate number between 30 and 60, intervention lasts for 30 to 60 seconds
    switch (dose) {
      case "1/4":
        var proBolusRR = new DrugEvent(
          currTime,
          currTime + timeLasting,
          5.0,
          "resp",
          "SUB",
        ); // Respritory rate pause event (Under development)
        var proBolusHR = new DrugEvent(
          currTime,
          currTime + timeLasting,
          5.0,
          "ecg",
          "SUB",
        ); // Heart rate(ECG) drop event (Under development)
        this.eventlist.push(proBolusRR); // Push to drug list
        this.eventlist.push(proBolusHR); // Push to drug list
        break;
      case "0.0%":
        var proBolusRR = new DrugEvent(
          currTime,
          currTime + timeLasting,
          5.0,
          "resp",
          "SUB",
        ); // Respritory rate pause event (Under development)
        var proBolusHR = new DrugEvent(
          currTime,
          currTime + timeLasting,
          5.0,
          "ecg",
          "SUB",
        ); // Heart rate(ECG) drop event (Under development)
        this.eventlist.push(proBolusRR); // Push to drug list
        this.eventlist.push(proBolusHR); // Push to drug list
        break;
      case "0.5%":
        var proBolusRR = new DrugEvent(
          currTime,
          currTime + timeLasting,
          5.0,
          "resp",
          "SUB",
        ); // Respritory rate pause event (Under development)
        var proBolusHR = new DrugEvent(
          currTime,
          currTime + timeLasting,
          5.0,
          "ecg",
          "SUB",
        ); // Heart rate(ECG) drop event (Under development)
        this.eventlist.push(proBolusRR); // Push to drug list
        this.eventlist.push(proBolusHR); // Push to drug list
        break;
      case "1.0%":
        var proBolusRR = new DrugEvent(
          currTime,
          currTime + timeLasting,
          5.0,
          "resp",
          "SUB",
        ); // Respritory rate pause event (Under development)
        var proBolusHR = new DrugEvent(
          currTime,
          currTime + timeLasting,
          5.0,
          "ecg",
          "SUB",
        ); // Heart rate(ECG) drop event (Under development)
        this.eventlist.push(proBolusRR); // Push to drug list
        this.eventlist.push(proBolusHR); // Push to drug list
        break;
      case "1.5%":
        var proBolusRR = new DrugEvent(
          currTime,
          currTime + timeLasting,
          5.0,
          "resp",
          "SUB",
        ); // Respritory rate pause event (Under development)
        var proBolusHR = new DrugEvent(
          currTime,
          currTime + timeLasting,
          5.0,
          "ecg",
          "SUB",
        ); // Heart rate(ECG) drop event (Under development)
        this.eventlist.push(proBolusRR); // Push to drug list
        this.eventlist.push(proBolusHR); // Push to drug list
        break;
      case "2.0%":
        var proBolusRR = new DrugEvent(
          currTime,
          currTime + timeLasting,
          5.0,
          "resp",
          "SUB",
        ); // Respritory rate pause event (Under development)
        var proBolusHR = new DrugEvent(
          currTime,
          currTime + timeLasting,
          5.0,
          "ecg",
          "SUB",
        ); // Heart rate(ECG) drop event (Under development)
        this.eventlist.push(proBolusRR); // Push to drug list
        this.eventlist.push(proBolusHR); // Push to drug list
        break;
      case "2.5%":
        var proBolusRR = new DrugEvent(
          currTime,
          currTime + timeLasting,
          5.0,
          "resp",
          "SUB",
        ); // Respritory rate pause event (Under development)
        var proBolusHR = new DrugEvent(
          currTime,
          currTime + timeLasting,
          5.0,
          "ecg",
          "SUB",
        ); // Heart rate(ECG) drop event (Under development)
        this.eventlist.push(proBolusRR); // Push to drug list
        this.eventlist.push(proBolusHR); // Push to drug list
        break;
      case "3.0%":
        var proBolusRR = new DrugEvent(
          currTime,
          currTime + timeLasting,
          5.0,
          "resp",
          "SUB",
        ); // Respritory rate pause event (Under development)
        var proBolusHR = new DrugEvent(
          currTime,
          currTime + timeLasting,
          5.0,
          "ecg",
          "SUB",
        ); // Heart rate(ECG) drop event (Under development)
        this.eventlist.push(proBolusRR); // Push to drug list
        this.eventlist.push(proBolusHR); // Push to drug list
        break;
      case "3.5%":
        var proBolusRR = new DrugEvent(
          currTime,
          currTime + timeLasting,
          5.0,
          "resp",
          "SUB",
        ); // Respritory rate pause event (Under development)
        var proBolusHR = new DrugEvent(
          currTime,
          currTime + timeLasting,
          5.0,
          "ecg",
          "SUB",
        ); // Heart rate(ECG) drop event (Under development)
        this.eventlist.push(proBolusRR); // Push to drug list
        this.eventlist.push(proBolusHR); // Push to drug list
        break;
      case "4.0%":
        var proBolusRR = new DrugEvent(
          currTime,
          currTime + timeLasting,
          5.0,
          "resp",
          "SUB",
        ); // Respritory rate pause event (Under development)
        var proBolusHR = new DrugEvent(
          currTime,
          currTime + timeLasting,
          5.0,
          "ecg",
          "SUB",
        ); // Heart rate(ECG) drop event (Under development)
        this.eventlist.push(proBolusRR); // Push to drug list
        this.eventlist.push(proBolusHR); // Push to drug list
        break;
      case "4.5%":
        var proBolusRR = new DrugEvent(
          currTime,
          currTime + timeLasting,
          5.0,
          "resp",
          "SUB",
        ); // Respritory rate pause event (Under development)
        var proBolusHR = new DrugEvent(
          currTime,
          currTime + timeLasting,
          5.0,
          "ecg",
          "SUB",
        ); // Heart rate(ECG) drop event (Under development)
        this.eventlist.push(proBolusRR); // Push to drug list
        this.eventlist.push(proBolusHR); // Push to drug list
        break;
      case "5.0%":
        var proBolusRR = new DrugEvent(
          currTime,
          currTime + timeLasting,
          5.0,
          "resp",
          "SUB",
        ); // Respritory rate pause event (Under development)
        var proBolusHR = new DrugEvent(
          currTime,
          currTime + timeLasting,
          5.0,
          "ecg",
          "SUB",
        ); // Heart rate(ECG) drop event (Under development)
        this.eventlist.push(proBolusRR); // Push to drug list
        this.eventlist.push(proBolusHR); // Push to drug list
        break;
      case "0.05mg/kg":
        var proBolusRR = new DrugEvent(
          currTime,
          currTime + timeLasting,
          5.0,
          "resp",
          "SUB",
        ); // Respritory rate pause event (Under development)
        var proBolusHR = new DrugEvent(
          currTime,
          currTime + timeLasting,
          5.0,
          "ecg",
          "SUB",
        ); // Heart rate(ECG) drop event (Under development)
        this.eventlist.push(proBolusRR); // Push to drug list
        this.eventlist.push(proBolusHR); // Push to drug list
        break;
      case "Full volume":
        var randomECG = parseFloat(
          Math.floor(Math.random() * 6 + 0) + 10,
        ).toFixed(1);
        var proBolusRR = new DrugEvent(
          currTime,
          currTime + timeLasting,
          0.0,
          "resp",
          "SET",
        ); // Respritory rate pause event (Under development)
        var proBolusHR = new DrugEvent(
          currTime,
          currTime + timeLasting,
          randomECG,
          "ecg",
          "SUB",
        ); // Heart rate(ECG) drop event (Under development)
        this.eventlist.push(proBolusRR); // Push to drug list
        this.eventlist.push(proBolusHR); // Push to drug list
        break;

      default:
        alert(`Dose: ${dose} is not understood in propofulBolus`);
    }
  }

    resetSimulation() {
        // Code to reset relevant simulation variables or UI elements
        console.log("Resetting simulation variables...");
        // For example: reset timers, clear patient data, etc.
    }


    stopSimulation() {
        // Code to stop any ongoing processes or intervals
        console.log("Stopping simulation...");
        // For example: clear intervals, stop data streams, etc.
    }


    logDeathEvent(drug, dosage) {
        // Code to log the death event, which could be sent to a server or logged in the console
        console.log(`Death logged: ${drug} overdose at ${dosage}mg`);
    }

    applyDrugEffect(drug, dosage) {
        console.log(`Applying effect of ${drug.name} with a dosage of ${dosage}`);
    }


    /**
     * Purpose: Iterate through Simulation object and apply any events if nessecary
     * Parameters: Time-stamp <int> in seconds
     */
    step(time){
        if(!this.isPatientDead()){
            //Iterate the sim to get base stats from case data
            this.simulation.iterate(time);
            //Mutate the stat data based on events to be applied
            this.applyEvents(time);
            //Apply random number to mutated stats
            this.simulation.applyRandom();
            //Check for death before random numbers, dont want to randomly kill patients with varying random numbers
            this.simulation.checkDeath(time);
            //Update the display of elements
            this.simulation.updateMonitors();
            this.simulation.app
        }else{
            //Patient IS DEAD!
            $(function(){
                // add listener for when our confirmation button is clicked
                $('.confirmButton').click(function(){
                    $('.customAlert').css('animation', 'fadeOut 0.3s linear');
                    setTimeout(function(){
                        $('.customAlert').css('animation', 'none');
                        $('.customAlert').css('display', 'none');
                    }, 300);
                    window.location.reload();
                })
            });
        }

    }


    /**
     * Insert Drug methods here
     *
     *
     */

    //1/4 dose
    //ECG -5
    //RR -5


    //1/3 dose
    //ECG -5
    //RR -5


    //full volume
    //ECG - (10-15)
    //RR (supposed to be under SPO2)  = apnea (stop breathing)

    propofulBolus(currTime, dose){//assuming for now that dose is a string
        var timeLasting = (Math.floor(Math.random() * 30 + 0) + 30); //Generate number between 30 and 60, intervention lasts for 30 to 60 seconds
        switch(dose){
            case "1/4":
                var proBolusRR = new DrugEvent(currTime, (currTime+timeLasting), 5.0, "resp", "SUB"); //Respritory rate pause event (Under development)
                var proBolusHR = new DrugEvent(currTime, (currTime+timeLasting), 5.0, "ecg", "SUB"); //Heart rate(ECG) drop event (Under development)
                this.eventlist.push(proBolusRR); //Push to drug list
                this.eventlist.push(proBolusHR); //Push to drug list
                break;
            case "0.0%":
                var proBolusRR = new DrugEvent(currTime, (currTime+timeLasting), 5.0, "resp", "SUB"); //Respritory rate pause event (Under development)
                var proBolusHR = new DrugEvent(currTime, (currTime+timeLasting), 5.0, "ecg", "SUB"); //Heart rate(ECG) drop event (Under development)
                this.eventlist.push(proBolusRR); //Push to drug list
                this.eventlist.push(proBolusHR); //Push to drug list
                break;
            case "0.5%":
                var proBolusRR = new DrugEvent(currTime, (currTime+timeLasting), 5.0, "resp", "SUB"); //Respritory rate pause event (Under development)
                var proBolusHR = new DrugEvent(currTime, (currTime+timeLasting), 5.0, "ecg", "SUB"); //Heart rate(ECG) drop event (Under development)
                this.eventlist.push(proBolusRR); //Push to drug list
                this.eventlist.push(proBolusHR); //Push to drug list
                break;
            case "1.0%":
                var proBolusRR = new DrugEvent(currTime, (currTime+timeLasting), 5.0, "resp", "SUB"); //Respritory rate pause event (Under development)
                var proBolusHR = new DrugEvent(currTime, (currTime+timeLasting), 5.0, "ecg", "SUB"); //Heart rate(ECG) drop event (Under development)
                this.eventlist.push(proBolusRR); //Push to drug list
                this.eventlist.push(proBolusHR); //Push to drug list
                break;
            case "1.5%":
                var proBolusRR = new DrugEvent(currTime, (currTime+timeLasting), 5.0, "resp", "SUB"); //Respritory rate pause event (Under development)
                var proBolusHR = new DrugEvent(currTime, (currTime+timeLasting), 5.0, "ecg", "SUB"); //Heart rate(ECG) drop event (Under development)
                this.eventlist.push(proBolusRR); //Push to drug list
                this.eventlist.push(proBolusHR); //Push to drug list
                break;
            case "2.0%":
                var proBolusRR = new DrugEvent(currTime, (currTime+timeLasting), 5.0, "resp", "SUB"); //Respritory rate pause event (Under development)
                var proBolusHR = new DrugEvent(currTime, (currTime+timeLasting), 5.0, "ecg", "SUB"); //Heart rate(ECG) drop event (Under development)
                this.eventlist.push(proBolusRR); //Push to drug list
                this.eventlist.push(proBolusHR); //Push to drug list
                break;
            case "2.5%":
                var proBolusRR = new DrugEvent(currTime, (currTime+timeLasting), 5.0, "resp", "SUB"); //Respritory rate pause event (Under development)
                var proBolusHR = new DrugEvent(currTime, (currTime+timeLasting), 5.0, "ecg", "SUB"); //Heart rate(ECG) drop event (Under development)
                this.eventlist.push(proBolusRR); //Push to drug list
                this.eventlist.push(proBolusHR); //Push to drug list
                break;
            case "3.0%":
                var proBolusRR = new DrugEvent(currTime, (currTime+timeLasting), 5.0, "resp", "SUB"); //Respritory rate pause event (Under development)
                var proBolusHR = new DrugEvent(currTime, (currTime+timeLasting), 5.0, "ecg", "SUB"); //Heart rate(ECG) drop event (Under development)
                this.eventlist.push(proBolusRR); //Push to drug list
                this.eventlist.push(proBolusHR); //Push to drug list
                break;
            case "3.5%":
                var proBolusRR = new DrugEvent(currTime, (currTime+timeLasting), 5.0, "resp", "SUB"); //Respritory rate pause event (Under development)
                var proBolusHR = new DrugEvent(currTime, (currTime+timeLasting), 5.0, "ecg", "SUB"); //Heart rate(ECG) drop event (Under development)
                this.eventlist.push(proBolusRR); //Push to drug list
                this.eventlist.push(proBolusHR); //Push to drug list
                break;
            case "4.0%":
                var proBolusRR = new DrugEvent(currTime, (currTime+timeLasting), 5.0, "resp", "SUB"); //Respritory rate pause event (Under development)
                var proBolusHR = new DrugEvent(currTime, (currTime+timeLasting), 5.0, "ecg", "SUB"); //Heart rate(ECG) drop event (Under development)
                this.eventlist.push(proBolusRR); //Push to drug list
                this.eventlist.push(proBolusHR); //Push to drug list
                break;
            case "4.5%":
                var proBolusRR = new DrugEvent(currTime, (currTime+timeLasting), 5.0, "resp", "SUB"); //Respritory rate pause event (Under development)
                var proBolusHR = new DrugEvent(currTime, (currTime+timeLasting), 5.0, "ecg", "SUB"); //Heart rate(ECG) drop event (Under development)
                this.eventlist.push(proBolusRR); //Push to drug list
                this.eventlist.push(proBolusHR); //Push to drug list
                break;
            case "5.0%":
                var proBolusRR = new DrugEvent(currTime, (currTime+timeLasting), 5.0, "resp", "SUB"); //Respritory rate pause event (Under development)
                var proBolusHR = new DrugEvent(currTime, (currTime+timeLasting), 5.0, "ecg", "SUB"); //Heart rate(ECG) drop event (Under development)
                this.eventlist.push(proBolusRR); //Push to drug list
                this.eventlist.push(proBolusHR); //Push to drug list
                break;
            case "0.05mg/kg":
                var proBolusRR = new DrugEvent(currTime, (currTime+timeLasting), 5.0, "resp", "SUB"); //Respritory rate pause event (Under development)
                var proBolusHR = new DrugEvent(currTime, (currTime+timeLasting), 5.0, "ecg", "SUB"); //Heart rate(ECG) drop event (Under development)
                this.eventlist.push(proBolusRR); //Push to drug list
                this.eventlist.push(proBolusHR); //Push to drug list
                break;
            case "Full volume":
                var randomECG = parseFloat((Math.floor(Math.random() * 6 + 0) + 10)).toFixed(1);
                var proBolusRR = new DrugEvent(currTime, (currTime+timeLasting), 0.0, "resp", "SET"); //Respritory rate pause event (Under development)
                var proBolusHR = new DrugEvent(currTime, (currTime+timeLasting), randomECG, "ecg", "SUB"); //Heart rate(ECG) drop event (Under development)
                this.eventlist.push(proBolusRR); //Push to drug list
                this.eventlist.push(proBolusHR); //Push to drug list
                break;

            default:
                alert("Dose: " + dose + " is not understood in propofulBolus");



        }



    }
    /*Isoflurane Function
                HR      RR      ETCO2      SPO2    BP   temp
    0%, 0.5%        : No change
    1%              :-2 bpm/ -2bpm  / normal/ normal / -2 / no change
    1.5, 2, 2.5%    :-5 bpm/ -5bpm /normal / normal / -5 / no change
    3, 3.5, 4, 4.5% :-5 bpm/ -5bpm / +5    / normal /-5 /  -0.5
    5%              :patient die                       -----------------------------------------------------------CASE1
    */
  Isoflurane(iso_Dose, currTime) {
    const timeLasting = Math.floor(Math.random() * 30 + 0) + 30;

    if (iso_Dose >= 5.0) {
      // patient die
      this.simulation.killPatient(currTime);
    } else if (iso_Dose >= 3.0) {
      // HR(ecg) -5 bpm
      var isoECG = new DrugEvent(
        currTime,
        currTime + timeLasting,
        2.5,
        "ecg",
        "ADD",
      );
      this.eventlist.push(isoECG); // Push to drug list

      // RR -5 bpm RR
      var isoRR = new DrugEvent(currTime, 0, 5, "resp", "SUB");
      this.eventlist.push(isoRR); // Push to drug list

      // ETCO2 + 5
      const isoETCO2 = new DrugEvent(currTime, 0, 5, "etco2", "ADD");
      this.eventlist.push(isoETCO2); // Push to drug list

        if (iso_Dose >= 5.0){
            //patient die
            this.simulation.killPatient("Isoflurane", "5.0", currTime);
        }

      // temp - 0.5
      const isoTEMP = new DrugEvent(currTime, 0, 0.5, "temp", "SUB");
      this.eventlist.push(isoTEMP); // Push to drug list
    } else if (iso_Dose >= 1.5) {
      // ECG -5 bpm
      var isoECG = new DrugEvent(currTime, 0, 5, "ecg", "SUB");
      this.eventlist.push(isoECG); // Push to drug list

      // RR  -5 bpm
      var isoRR = new DrugEvent(currTime, 0, 5, "resp", "SUB");
      this.eventlist.push(isoRR); // Push to drug list

      // Blood pressure -5 (-5 on systolic dystolic and mean of NIBP)
      var isoBP = new DrugEvent(currTime, 0, 5, "nibp", "SUB");
      this.eventlist.push(isoBP); // Push to drug list
    } else if (iso_Dose >= 1.0) {
      // ECG -2 bpm
      var isoECG = new DrugEvent(currTime, 0, 2, "ecg", "SUB");
      this.eventlist.push(isoECG); // Push to drug list

      // RR  -2
      var isoRR = new DrugEvent(currTime, 0, 2, "resp", "SUB");
      this.eventlist.push(isoRR); // Push to drug list

      // Blood Pressure -2  NIBP (systlic dystolic and mean)
      var isoBP = new DrugEvent(currTime, 0, 2, "nibp", "SUB");
      this.eventlist.push(isoBP); // Push to drug list
    }
  }

  /*
    Can be given 4 times during surgery
    -Dose is fixed (0.05mg / kg)
    After that patient dies ----------------------------------------------------------Hydromorphone 4 times and patient dies
    Within 1 min of injection Decrease 5-10bpm of ECG
    */

  // If given 5th time. Patient dies + Stop the simulator.
  // On each dose:
  // Randomly choose number between 5-10
  // Decrease the ECG - (rand 5-10 )
  HydromorphoneIV(currTime) {
    const startTime = currTime;
    const effectDuration = 300; // 5 minutes in seconds

        this.HydroCounter ++;  //Adds hydrocounter to keep counting how many times the hydromorphone was added
        var randECG = (Math.floor(Math.random() * 6) + 5); //Generate number between 5 and 10 inclusive, intervention lasts till end.
        var hydroECG = new DrugEvent(currTime, 0, randECG, "ecg", "SUB"); //Apply the ecg change.
        this.eventlist.push(hydroECG); //Push to drug list

        // Continuously check if 5 minutes has passed
        while ((currTime - startTime) < effectDuration) {
            currTime = this.getCurrentTime(); // Assuming `getCurrentTime()` fetches updated time
            // Check current values against the starting condition and gradually adjust
            if (currTime - startTime >= effectDuration) {
                // If 5 minutes have passed, reverse the effect
                this.mutatedStats[0] += heartRateDrop; // Bump heart rate back up
                this.mutatedStats[3] += respRateDrop; // Bump respiratory rate back up
                this.updateMonitors();
                break; // Exit the loop once recovery is done
            }
        }


        //Check record of hydromorphone being applied.
        //If Hydromorphone was given 5 times, Alert lethal dose (patient is dying)
        if (this.HydroCounter > 4){
            this.simulation.killPatient("HydromorphoneIV", "0.05", currTime);
        }

    // Check record of hydromorphone being applied.
    // If Hydromorphone was given 5 times, Alert lethal dose (patient is dying)
    if (this.HydroCounter > 4) {
      this.simulation.killPatient(currTime);
    }
  }

  /*
    Injection takes 15 minutes
    After injection increase 5-10 NIBP
    [ systolic + (5-10bpm)/ diastolic + (5-10) / mean + (5-10) ]
    */
    IVCrystalloidFluidBolus(currTime){
        var randECG = (Math.floor(Math.random() * 3) + 3); //Generate number between 5 and 10 inclusive
        var crystalBP = new DrugEvent(currTime, (currTime+900), randECG, "nibp", "ADD");
        this.eventlist.push(crystalBP); //Push to drug list
    }

  /*
    Failure
    SPO2: 85%
    NIBP: 65/24 50
    RR: 6 breaths/min
    HR: 70/min
    Temp: 35.9 'C


    In any case where any one parameters reach any of the above specified parmeter,
    the simulator notify the user the failure.
    The cat is dead:(
    */

  /**
   * Purpose: Loop though events and apply the active ones to the Simulation
   * Parameters: Time-stamp <int> in seconds
   */
  applyEvents(time) {
    // loop through array and change states based on this
    this.eventlist.forEach((event, index) => {
      if (event.isActive(time)) {
        this.simulation.applyIntervention(event);
      } else {
        // could be over or could have not started run check
        if (event.getTimeEnd() <= time && event.getTimeEnd() != 0) {
          this.removeEvent(index);
        }
      }
    });
  }

  /**
   * Purpose: Remove event from the event list at the given position
   * Parameters: Position <int>
   * Returns: False if the position is invalid, else it returns True
   */
  removeEvent(position) {
    if (this.eventlist.length < position) {
      return false;
    }
  }

    /*Patient death check*/
    isPatientDead(){
        return this.isDead;
    }

    getHydrocounter(){
      return this.HydroCounter;
    }
}
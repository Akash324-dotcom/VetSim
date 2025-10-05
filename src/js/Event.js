/**
 * DrugEvent class
 * Purpose: An object to encapsulate the drug/fluid operation we wish to perform on the simulation
 * Author @NathanPatterson
 * Date created: 2022-07-06
 * Date last motified: 2022-07-18
 */

class DrugEvent {
  /**
   * Purpose: Constucts DrugEvent object
   * Parameters: Start time <Time in seconds> when the event is applied
   * *           End time <Time in seconds> when the event is finished and to be removed
   * *           Value <float (not sure yet)> value to be applied to simulation stat
   * *           Stat <String> simulation stat to be effected by the operation
   * *           Operation <String> operation that we apply to the simulation stat using the value
   *
   * Notes -> Operation types:
   * * SET = Set the stat to value
   * * MUL = Multiply stat by value
   * * ADD = Add value to stat
   * * SUB = Subtract value from stat
   *
   */
  constructor(startT, endT, value, stat, op) {
    this.startTime = startT; // Start time
    this.endTime = endT; // End time
    this.value = value; // Value to apply
    this.statEffect = stat; // Stat to effect i.e "spo2"
    this.operation = op; // Operation to apply
    this.active = false; // Active state
  }

  /**
   * Purpose: The following methods are getter methods to aid in returning their respective values
   * Returns: the value associated with the name of the function
   */

  getTimeEnd() {
    return this.endTime;
  }

  getOperation() {
    return this.operation;
  }

  getStat() {
    return this.statEffect;
  }

  getValue() {
    return this.value;
  }

  /**
   * Purpose: To check if the Event is active and should be applied
   * Returns: Returns true if the Event is active, False if not.
   * Note: If an event has a endTime of zero then it is active forever after its start time
   */
  isActive(currTime) {
    if (
      (this.startTime <= currTime && this.endTime > currTime) ||
      this.endTime == 0
    ) {
      return true;
    }
    return false;
  }


}

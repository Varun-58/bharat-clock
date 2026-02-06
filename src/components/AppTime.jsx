function CurrentTime() {
  let ct = new Date()

  return <div className="child-div">
    <p className="time">This is the current time : {ct.toLocaleDateString()} and {ct.toLocaleTimeString()}</p>
  </div>
}
export default CurrentTime;
export function getCurrentSystemPath({ lastDirVal = 0 } = {}) {
  const pathname = window.location.pathname
  let index = pathname.length - 1, findString = pathname.substring(0, index)
  let findTimes = 0
  while(findString.lastIndexOf('/') !== -1 && lastDirVal !== findTimes - 1) {
    index = findString.lastIndexOf('/')
    findString = findString.substring(0, index)
    findTimes++
  }
  return findString
}

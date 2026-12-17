const result = document.getElementById("demo-result");
document.querySelectorAll(".run-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const action = button.dataset.action;
    result.classList.remove("hidden");
    if (action === "s3") {
      result.innerHTML = "<strong>Demo completed — S3 remediation workflow</strong><br>1. Suspicious bucket policy event received.<br>2. Target bucket identified (simulation).<br>3. Block Public Access settings would be enabled.<br>4. Security notification would be sent through SNS.<br><em>No AWS API was called. This is a frontend demonstration.</em>";
    } else {
      result.innerHTML = "<strong>Demo completed — security group workflow</strong><br>1. Inbound rule change event received.<br>2. Security group identified (simulation).<br>3. Unrestricted ingress rules would be reviewed and revoked.<br>4. Security notification would be sent through SNS.<br><em>No AWS API was called. This is a frontend demonstration.</em>";
    }
    result.scrollIntoView({behavior:"smooth", block:"nearest"});
  });
});
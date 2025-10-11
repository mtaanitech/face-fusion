let userData = null
let currentPlatform = null

// Load user data on page load
async function loadUserData() {
  try {
    const response = await fetch("/api/user")
    const data = await response.json()

    if (!data.success) {
      window.location.href = "login.html"
      return
    }

    userData = data.user
    updateUI()
    checkDailyClaim()
  } catch (error) {
    console.error("Error loading user data:", error)
    window.location.href = "login.html"
  }
}

// Update UI with user data
function updateUI() {
  document.getElementById("username").textContent = userData.username
  document.getElementById("tokenBalance").textContent = userData.tokens

  const subscriptionType = userData.subscription === "unlimited" ? "Unlimited Plan" : "Free Plan"
  document.getElementById("subscriptionType").textContent = subscriptionType

  // Update follow buttons
  const telegramBtn = document.getElementById("telegramBtn")
  const whatsappBtn = document.getElementById("whatsappBtn")
  const telegramCard = document.getElementById("telegramCard")
  const whatsappCard = document.getElementById("whatsappCard")

  if (userData.followedTelegram) {
    telegramBtn.innerHTML = "<span>Claimed</span>"
    telegramBtn.classList.add("claimed")
    telegramBtn.disabled = true
    telegramCard.style.opacity = "0.6"
  }

  if (userData.followedWhatsApp) {
    whatsappBtn.innerHTML = "<span>Claimed</span>"
    whatsappBtn.classList.add("claimed")
    whatsappBtn.disabled = true
    whatsappCard.style.opacity = "0.6"
  }
}

// Check if daily claim is available
function checkDailyClaim() {
  const today = new Date().toISOString().split("T")[0]
  const lastClaim = userData.lastDailyClaim

  if (lastClaim !== today) {
    // Show daily claim modal automatically
    setTimeout(() => {
      openDailyClaimModal()
    }, 2000)
  }
}

// Open daily claim modal
function openDailyClaimModal() {
  const modal = document.getElementById("dailyClaimModal")
  const today = new Date().toISOString().split("T")[0]
  const lastClaim = userData.lastDailyClaim

  if (lastClaim === today) {
    document.getElementById("dailyClaimMessage").textContent =
      "You have already claimed your daily tokens today. Come back tomorrow!"
    document.getElementById("claimBtn").disabled = true
    document.getElementById("claimBtn").style.opacity = "0.5"
  } else {
    document.getElementById("dailyClaimMessage").textContent = "Claim your daily 2 free tokens!"
    document.getElementById("claimBtn").disabled = false
    document.getElementById("claimBtn").style.opacity = "1"
  }

  modal.classList.add("active")
}

// Close daily claim modal
function closeDailyClaimModal() {
  const modal = document.getElementById("dailyClaimModal")
  modal.classList.remove("active")
}

// Claim daily tokens
async function claimDailyTokens() {
  try {
    const response = await fetch("/api/daily-claim", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    })

    const data = await response.json()

    if (data.success) {
      showNotification("2 tokens claimed successfully!", "success")
      userData.tokens = data.tokens
      userData.lastDailyClaim = new Date().toISOString().split("T")[0]
      updateUI()
      closeDailyClaimModal()
    } else {
      showNotification(data.message, "error")
    }
  } catch (error) {
    showNotification("An error occurred. Please try again.", "error")
  }
}

// Follow platform
function followPlatform(platform) {
  currentPlatform = platform
  const modal = document.getElementById("followModal")
  const followLink = document.getElementById("followLink")
  const followModalTitle = document.getElementById("followModalTitle")
  const followModalMessage = document.getElementById("followModalMessage")

  if (platform === "telegram") {
    followModalTitle.textContent = "Join Our Telegram"
    followModalMessage.textContent = "Follow our Telegram channel to get updates and claim 2 free tokens!"
    followLink.href = "https://t.me/emihenz"
    document.getElementById("followBtnText").innerHTML = '<i class="fab fa-telegram"></i> Join Telegram'
  } else if (platform === "whatsapp") {
    followModalTitle.textContent = "Join Our WhatsApp Channel"
    followModalMessage.textContent = "Follow our WhatsApp channel to never miss updates and claim 2 free tokens!"
    followLink.href = "https://whatsapp.com/channel/0029VavRdTKEwEk6s2R5Ej1u"
    document.getElementById("followBtnText").innerHTML = '<i class="fab fa-whatsapp"></i> Join WhatsApp'
  }

  modal.classList.add("active")
}

// Claim follow tokens
async function claimFollowTokens() {
  try {
    const response = await fetch("/api/follow", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ platform: currentPlatform }),
    })

    const data = await response.json()

    if (data.success) {
      showNotification(data.message, "success")
      userData.tokens = data.tokens
      if (currentPlatform === "telegram") {
        userData.followedTelegram = true
      } else if (currentPlatform === "whatsapp") {
        userData.followedWhatsApp = true
      }
      updateUI()
      closeFollowModal()
    } else {
      showNotification(data.message, "error")
    }
  } catch (error) {
    showNotification("An error occurred. Please try again.", "error")
  }
}

// Close follow modal
function closeFollowModal() {
  const modal = document.getElementById("followModal")
  modal.classList.remove("active")
}

// Logout
async function logout() {
  try {
    await fetch("/api/logout", { method: "POST" })
    window.location.href = "login.html"
  } catch (error) {
    console.error("Logout error:", error)
    window.location.href = "login.html"
  }
}

// Notification System
function showNotification(message, type = "success") {
  const notification = document.getElementById("notification")
  if (notification) {
    notification.textContent = message
    notification.className = `notification ${type} show`

    setTimeout(() => {
      notification.classList.remove("show")
    }, 3000)
  }
}

// Initialize
document.addEventListener("DOMContentLoaded", loadUserData)

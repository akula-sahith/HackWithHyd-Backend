import User from "../models/User.js";
import Startup from "../models/Startup.js";
import StudentOrganizer from "../models/StudentOrganizer.js";

export const simulateStudentOrganizer = async (req, res) => {
  try {
    const { userId, adjustments } = req.body;

    // 1️⃣ Check user exists
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    // 2️⃣ Check credits
    if (user.credits <= 0) {
      return res.status(403).json({ message: "Not enough credits. Please purchase more." });
    }

    // 3️⃣ Fetch student organizer
    const organizer = await StudentOrganizer.findOne({ userId: userId });
    if (!organizer) return res.status(404).json({ message: "Organizer not found" });

    // 4️⃣ Apply slider adjustments or use current DB values
    const sponsorshipAmount = adjustments.sponsorshipAmount ?? organizer.sponsorshipAmount;
    const ticketPrice = adjustments.ticketPrice ?? organizer.ticketPrice;
    const expectedAttendees = adjustments.expectedAttendees ?? organizer.expectedAttendees;
    const prizePool = adjustments.prizePool ?? organizer.prizePool;
    const marketingBudget = adjustments.marketingBudget ?? organizer.marketingBudget;
    const otherExpenses = adjustments.otherExpenses ?? organizer.otherExpenses;

    // 5️⃣ Calculate total revenue and expenses
    const totalRevenue = sponsorshipAmount + ticketPrice * expectedAttendees;
    const totalExpenses = prizePool + marketingBudget + otherExpenses;
    const netCashFlow = totalRevenue - totalExpenses;
    const remainingBalance = organizer.initialBudget + netCashFlow;

    // 6️⃣ Deduct 1 credit for simulation
    user.credits -= 1;
    await user.save();

    // 7️⃣ Return results
    res.json({
      totalRevenue,
      totalExpenses,
      netCashFlow,
      remainingBalance,
      cashProjection: [
        {
          month: 1,
          balance: remainingBalance
        }
      ]
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};


export const simulateStartup = async (req, res) => {
  try {
    const { userId, adjustments } = req.body;

    // 1️⃣ Check if user exists
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    // 2️⃣ Check credits
    if (user.credits <= 0) {
      return res.status(403).json({ message: "Not enough credits. Please purchase more." });
    }

    // 3️⃣ Fetch startup linked to user
    const startup = await Startup.findOne({ userId: userId });
    if (!startup) return res.status(404).json({ message: "Startup not found" });

    // 4️⃣ Apply slider adjustments
    const employeeCount = startup.employeeCount + (adjustments.extraEmployees || 0);
    const avgSalary = adjustments.newSalaryPerEmployee || startup.avgSalaryPerEmployee;
    const revenue = adjustments.newRevenue || startup.monthlyRevenue;
    const expenses = adjustments.newExpenses || startup.monthlyExpenses;
    const oneTimeExpense = adjustments.oneTimeExpense || 0;

    // 5️⃣ Calculate total payroll & burn
    const totalPayroll = employeeCount * avgSalary;
    const totalMonthlyBurn = totalPayroll + expenses - revenue;
    const runway = totalMonthlyBurn <= 0 
      ? Infinity 
      : (startup.initialAmount - oneTimeExpense) / totalMonthlyBurn;

    // 6️⃣ Update user credits
    user.credits -= 1;
    await user.save();

    // 7️⃣ Return simulation results
    res.json({
      totalPayroll,
      totalMonthlyBurn,
      runwayMonths: runway,
      cashProjection: Array.from({ length: 12 }, (_, i) => ({
        month: i + 1,
        balance: (startup.initialAmount - oneTimeExpense) - totalMonthlyBurn * (i + 1)
      }))
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

const supabase = require("../config/supabaseClient");


// GET BALANCE
exports.getBalance = async (req, res) => {

  const userId = req.user.id;

  const { data, error } = await supabase
    .from("users")
    .select("balance")
    .eq("id", userId)
    .single();

  if (error) {
    return res.status(500).json({ message: error.message });
  }

  res.json(data);
};



// TRANSFER MONEY
exports.transferMoney = async (req, res) => {

  const senderId = req.user.id;
  const { receiverId, amount } = req.body;

  // get sender
  const { data: sender } = await supabase
    .from("users")
    .select("*")
    .eq("id", senderId)
    .single();

  if (!sender) {
    return res.json({ message: "Sender not found" });
  }

  if (sender.balance < amount) {
    return res.json({ message: "Insufficient balance" });
  }

  // deduct sender balance
  await supabase
    .from("users")
    .update({ balance: sender.balance - amount })
    .eq("id", senderId);

  // get receiver
  const { data: receiver } = await supabase
    .from("users")
    .select("*")
    .eq("id", receiverId)
    .single();

  if (!receiver) {
    return res.json({ message: "Receiver not found" });
  }

  // add receiver balance
  await supabase
    .from("users")
    .update({ balance: receiver.balance + amount })
    .eq("id", receiverId);


  // create transaction entries
  await supabase
    .from("transactions")
    .insert([
      {
        sender_id: senderId,
        receiver_id: receiverId,
        amount: amount,
        transaction_type: "debit"
      },
      {
        sender_id: senderId,
        receiver_id: receiverId,
        amount: amount,
        transaction_type: "credit"
      }
    ]);

  res.json({ message: "Transfer successful" });

};



// GET STATEMENT
exports.getStatement = async (req, res) => {

  const userId = req.user.id;

  const { data, error } = await supabase
    .from("transactions")
    .select("*")
    .or(`sender_id.eq.${userId},receiver_id.eq.${userId}`)
    .order("created_at", { ascending: false });

  if (error) {
    return res.status(500).json({ message: error.message });
  }

  res.json(data);

};
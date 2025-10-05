/*
  # Fix RPC Function Permissions
  
  Grant public access to validate_invite_code function so it can be called during signup
*/

-- Grant execute permission to anon users for signup validation
GRANT EXECUTE ON FUNCTION validate_invite_code(text) TO anon;
GRANT EXECUTE ON FUNCTION validate_invite_code(text) TO authenticated;

-- Grant execute permission to authenticated users for limit checking
GRANT EXECUTE ON FUNCTION check_limit(uuid, text) TO authenticated;

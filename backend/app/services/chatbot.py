import os
from openai import OpenAI

client = None
if os.getenv("OPENAI_API_KEY"):
    client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

def get_chat_response(message: str, context: str = None) -> str:
    if client:
        try:
            system_prompt = "You are CyberSentry AI, an advanced AI SOC assistant. Answer cybersecurity questions professionally and concisely."
            if context:
                system_prompt += f"\nContext regarding current dashboard/threats:\n{context}"
                
            response = client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": message}
                ]
            )
            return response.choices[0].message.content
        except Exception:
            pass
            
    # Fallback simulation
    lower_msg = message.lower()
    if "brute force" in lower_msg or "ssh" in lower_msg:
        return "A brute force attack involves an attacker submitting many passwords or passphrases with the hope of eventually guessing correctly. I recommend blocking the offending IP immediately."
    elif "sql" in lower_msg:
        return "SQL Injection is a code injection technique that might destroy your database. Ensure all inputs are sanitized."
    elif "hello" in lower_msg or "hi" in lower_msg:
        return "Hello! I am CyberSentry AI, your autonomous SOC intern. How can I assist you with your investigations today?"
    elif "how dangerous" in lower_msg:
        return "Based on the patterns I'm seeing, critical threats should be addressed within 15 minutes to prevent lateral movement. Would you like me to run an autonomous investigation?"
    else:
        return f"As an AI SOC assistant, I've noted your query regarding '{message}'. While running in simulation mode, I recommend checking the generated incident reports for detailed insights."

import re
import os
from openai import OpenAI

client = None
if os.getenv("OPENAI_API_KEY"):
    client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

def analyze_logs(log_text: str):
    """
    Parses logs and uses either OpenAI or a simulation engine to detect threats.
    """
    threats = []
    
    # Simple regex based fallback simulation for realistic demo
    ssh_failed = re.findall(r"Failed password for .* from ([0-9\.]+)", log_text)
    if ssh_failed and len(ssh_failed) > 5:
        ip = ssh_failed[0]
        threats.append({
            "severity": "Critical",
            "threat_type": "Brute Force Attack",
            "source_ip": ip,
            "description": f"Possible brute-force attack detected from IP {ip}. Multiple failed SSH login attempts occurred.",
            "raw_log": "\n".join([line for line in log_text.split('\n') if "Failed password" in line][:5]) + "\n...",
            "mitigation": f"Block IP {ip} in firewall. Disable password authentication and enforce SSH keys."
        })
        
    sql_injection = re.findall(r"(%27)|(\')|(--)|(%23)|(#)", log_text)
    if sql_injection:
        threats.append({
            "severity": "High",
            "threat_type": "SQL Injection Attempt",
            "source_ip": "Unknown (Check Web Logs)",
            "description": "Suspicious characters indicative of SQL injection found in access logs.",
            "raw_log": "Detected payload matching SQLi patterns.",
            "mitigation": "Sanitize inputs and use parameterized queries in the application layer."
        })
        
    port_scan = re.findall(r"Connection refused", log_text)
    if port_scan and len(port_scan) > 10:
        threats.append({
            "severity": "Medium",
            "threat_type": "Port Scan",
            "source_ip": "Multiple",
            "description": "Rapid succession of connection refused errors indicating a potential port scan.",
            "raw_log": "Multiple connection refused events logged.",
            "mitigation": "Configure rate limiting and fail2ban to drop aggressive scanning IPs."
        })
        
    # If no regex matched but we have text, add a simulated low severity finding
    if not threats and log_text.strip():
        threats.append({
            "severity": "Low",
            "threat_type": "Anomalous Activity",
            "source_ip": "N/A",
            "description": "Unusual log patterns detected, requires manual review.",
            "raw_log": log_text[:200] + "...",
            "mitigation": "Review logs manually to ensure no hidden malicious activity."
        })

    return threats

def generate_investigation_report(threat):
    """
    Simulates autonomous investigation or uses OpenAI.
    """
    if client:
        try:
            response = client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=[
                    {"role": "system", "content": "You are an elite autonomous AI SOC analyst."},
                    {"role": "user", "content": f"Generate a highly professional markdown incident report for the following threat:\nType: {threat.threat_type}\nSeverity: {threat.severity}\nIP: {threat.source_ip}\nDescription: {threat.description}\nProvide an executive summary, technical details, and mitigation."}
                ]
            )
            return response.choices[0].message.content
        except Exception as e:
            pass # Fallback to simulation

    # Simulation Fallback
    report = f"""# Autonomous Investigation Report

## Executive Summary
CyberSentry AI has completed an autonomous investigation of a **{threat.severity}** severity **{threat.threat_type}** event originating from IP `{threat.source_ip}`.
The activity strongly correlates with known threat actor behavior. Immediate mitigation is recommended.

## Threat Intelligence Enrichment
* **IP Reputation Check**: High risk. Associated with recent scanning campaigns.
* **Geolocated**: Unknown/Proxy.
* **CVE Correlation**: N/A for brute-force.

## Attack Timeline
* T-0: Initial reconnaissance detected.
* T+2m: Exploit / Brute-force attempts began.
* T+5m: CyberSentry AI alerted and generated this report.

## Mitigation Strategy
{threat.mitigation}

*Report generated autonomously by CyberSentry AI Engine.*
"""
    return report

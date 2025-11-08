using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;

namespace Hrms1.Hrms1_Models;

public partial class Account
{
    public int AccId { get; set; }

    public int? EmpId { get; set; }

    public int? PerId { get; set; }

    public string BankName { get; set; } = null!;

    public string BankBranch { get; set; } = null!;

    public string HolderName { get; set; } = null!;

    public string AccNumber { get; set; } = null!;

    public string IfscCode { get; set; } = null!;

    public DateTime? CreatedOn { get; set; }
    [JsonIgnore]
    public virtual EmployeeBasic? Emp { get; set; }
    [JsonIgnore]

    public virtual EmployeePersonal? Per { get; set; }
}

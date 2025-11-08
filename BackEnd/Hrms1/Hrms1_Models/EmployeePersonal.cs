using System;
using System.Collections.Generic;
using System.Text.Json.Serialization;

namespace Hrms1.Hrms1_Models;

public partial class EmployeePersonal
{
    public int PerId { get; set; }

    public int? EmpId { get; set; }

    public string AadharNo { get; set; } = null!;

    public string PanNo { get; set; } = null!;

    public string Address1 { get; set; } = null!;

    public string Address2 { get; set; } = null!;

    public string Pincode { get; set; } = null!;

    public string EmrContact { get; set; } = null!;

    public string Qualification { get; set; } = null!;

    public string PersonalEmail { get; set; } = null!;

    public string ParentName { get; set; } = null!;

    public bool? Vaccinated { get; set; }

    public virtual ICollection<Account> Accounts { get; set; } = new List<Account>();
    [JsonIgnore]

    public virtual EmployeeBasic? Emp { get; set; }
}

using System;
using System.Collections.Generic;
using System.Linq;
using System.Reflection;
using System.Text.RegularExpressions;

public class ColumnInfo
{
    public string? Field { get; set; }
    public string? Header { get; set; }
}

public class ColumnInfoHelper
{
    // Get column information from a type
    public List<ColumnInfo> GetColumnInfo(string className)
    {
        Type? type = Type.GetType(className) ?? Assembly.GetExecutingAssembly().GetType(className);
        if (type == null) return new List<ColumnInfo>();

        return type.GetProperties(BindingFlags.Public | BindingFlags.Instance)
            .Select(p => new ColumnInfo
            {
                Field = p.Name,
                Header = Regex.Replace(p.Name, "(\\B[A-Z])", " $1")
            })
            .ToList();
    }
    public List<string> GetClassNames(string targetNamespace, string classPrefix)
    {
        // Get all types in the current assembly
        var types = Assembly.GetExecutingAssembly().GetTypes();

        // Filter types by the namespace and the class name prefix
        return types
            .Where(t => t.IsClass && t.Namespace == targetNamespace && t.Name.StartsWith(classPrefix))
            .Select(t => t.Name)
            .ToList();
    }
}

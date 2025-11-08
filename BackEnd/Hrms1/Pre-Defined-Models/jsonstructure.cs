
/// <summary>
/// Represents the structure of a JSON HTTP response.
/// </summary>
public class JsonStructure
{
    /// <summary>
    /// Gets or sets the status of the JSON response.
    /// </summary>
    public bool? Result { get; set; }

    /// <summary>
    /// Gets or sets the error code of the JSON response.
    /// </summary>
    public string? ErrorCode { get; set; }

    /// <summary>
    /// Gets or sets the message of the JSON response.
    /// </summary>
    public string? Message { get; set; }

    /// <summary>
    /// Gets or sets the data object of the JSON response.
    /// </summary>
    public dynamic? Data { get; set; } // You can replace 'dynamic' with a specific type if needed
}

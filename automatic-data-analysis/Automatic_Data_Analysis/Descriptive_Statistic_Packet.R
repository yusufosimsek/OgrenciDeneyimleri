## Summary:
## This script ensures works for every variables descriptive statistic graphs and tables.

##----------------------------------------------------------------------------------------------------##
##----------------------------------------------------------------------------------------------------##

## Libries
library(moments)
library(ggplot2)

##----------------------------------------------------------------------------------------------------##
## STEP 1: Taking DF and Naming
##----------------------------------------------------------------------------------------------------##

Analyze_Dataframe <- function(df) {
  # If not a df, stop
  if (!is.data.frame(df)) {
    stop("Please enter a dataframe")
  }
  
  # Controlling variable names and if no name, attending a name
  for (i in seq_along(df)) {
    if (is.null(colnames(df)[i]) || colnames(df)[i] == "" || is.na(colnames(df)[i])) {
      colnames(df)[i] <- paste0("Variable_", i)
    }
  }

  results <- list()

  
  # Start iteration for every variables
  for (col_name in colnames(df)) {
    variable_data <- df[[col_name]]
    type_info <- Control_And_Report(variable_data)
    
    if (type_info == "Numeric") {
      stats <- Descriptive_Statistic(variable_data, type_info, col_name)
      results[[col_name]] <- stats
    } else if (type_info == "Categoric") {
      stats <- Categoric_Statistic(variable_data, col_name)
      results[[col_name]] <- stats
    }
  }
  
  return(invisible(results))
}

##----------------------------------------------------------------------------------------------------##
## STEP 2: Data Type Control
##----------------------------------------------------------------------------------------------------##

Control_And_Report <- function(x) {
  # Determine base type of data
  
  if (is.numeric(x)) {
    type_info <- "Numeric"
    cat("Data Type: ", type_info, "\n")
    
  } else if (is.factor(x) || is.character(x)) {
    type_info <- "Categoric"
    cat("Data Type: ", type_info, "\n")
    
  } else if (inherits(x, c("Date", "POSIXct", "POSIXlt"))) {
    type_info <- "Date"
    cat("Data Type: ", type_info, "\n")
    
  } else {
    type_info <- "Other"
    cat("Data Type: Other\n")
  }
  
  return(type_info)
}

##----------------------------------------------------------------------------------------------------##
## STEP 3: Descriptive Statistic
##----------------------------------------------------------------------------------------------------##


## Mean Function
### There are one more than mean types and users can be chocen anyone. Therefore all mean types function.

Mean_Type <- function(x) {
  # NA Cleaning
  x <- x[!is.na(x)]
  
  choices <- c("Arithmetic", "Trimmed (%10)", "Exponential (Geometric)", "Harmonic", "Weighted")
  selections <- select.list(choices, multiple = TRUE, title = "Select Mean Types")
  
  mean_results <- list()
  
  if ("Arithmetic" %in% selections) mean_results$Arithmetic <- mean(x)
  if ("Trimmed (%10)" %in% selections) mean_results$Trimmed <- mean(x, trim = 0.1)
  if ("Exponential (Geometric)" %in% selections) {
    if(any(x <= 0)) mean_results$Geometric <- "Error: Values must be > 0"
    else mean_results$Geometric <- exp(mean(log(x)))
  }
  if ("Harmonic" %in% selections) {
    if(any(x <= 0)) mean_results$Harmonic <- "Error: Values must be > 0"
    else mean_results$Harmonic <- 1 / mean(1 / x)
  }
  if ("Weighted" %in% selections) {
    cat("Enter weights with ',' ")
    w_input <- readline()
    w <- as.numeric(unlist(strsplit(w_input, ",")))
    if (length(w) == length(x)) mean_results$Weighted <- weighted.mean(x, w)
    else mean_results$Weighted <- "Error: Length mismatch"
  }
  
  return(mean_results)
}

## Mode Function
## There are one more than mode types and users can choice anyone (That can be for categorical variables)

Mode_Types <- function(x){
  x <- x[!is.na(x)]
  if (length(x) == 0) return(NA)
  
  Frequency_Table <- table(x)
  Max_Frequency_Table <- max(Frequency_Table)
  
  if(Max_Frequency_Table == 1) return("No Mode")
  
  Modes <- names(Frequency_Table)[Frequency_Table == Max_Frequency_Table]
  
  return(paste(Modes, collapse = ", "))
}



## Categorical Datas Descriptive Statistic Metrics
Categoric_Statistic <- function(x, col_name) {
  # NA Cleanin
  x <- x[!is.na(x)]
  
  # 1. Frequency and Percent Graph
  freq_table <- table(x)
  perc_table <- prop.table(freq_table) * 100
  
  final_table <- data.frame(
    Count = as.vector(freq_table),
    Percentage = paste0(round(as.vector(perc_table), 2), "%"),
    row.names = names(freq_table)
  )
  
  cat("\n--- Frequency Table ---\n")
  print(final_table)
  
  # 2. Mode (Main mode function)
  cat("\nMode:", Mode_Types(x), "\n")
  
  # 3. Graph Chocing
  cat("\nWould you like to see a Bar Plot?")
  if (menu(c("Yes", "No")) == 1) {
    df_plot <- data.frame(Category = names(freq_table), Count = as.vector(freq_table))
    
    print(
      ggplot(df_plot, aes(x = Category, y = Count, fill = Category)) +
        geom_bar(stat = "identity") +
        theme_minimal() +
        ggtitle(paste(col_name, "- Categorical Distribution")) +
        geom_text(aes(label = Count), vjust = -0.3) # It writes number on bars.
    )
  }
  
  return(invisible(final_table))
}

  

## Descriptive Statistic function

Descriptive_Statistic <- function(x, type_info, col_name){

  
  if (type_info != "Numeric") {
    cat(col_name, "not numeric.\n")
    return(NULL)
  }else{
    
    ## Cleaning na values
    x <- x[!is.na(x)] 
    ## Returning in this scope that choice mean type for using in Descriptive_Statistic function.
    Choice_Mean <- Mean_Type(x)
    ## Mode function for using in this scope
    calculated_mode <- Mode_Types(x)
    
    Descriptive_Statistic_Results <- list(
      
      Mean          =     Choice_Mean,
      Std_Deviation =     sd(x),
      Skewness      =     skewness(x),
      Kurtosis      =     kurtosis(x),
      Median        =     median(x),
      Mode          =     calculated_mode,
      Q1            =     quantile(x, 0.25),
      Q2            =     quantile(x, 0.50),
      Q3            =     quantile(x, 0.75),
      Minimum       =     min(x),
      Maximum       =     max(x)
    )
  }
  
  
  ## Graph choicing
  
  Graph_Choices <- c("Histogram", "Box-Plot", "Violin-Plot", "Density-Plot", "QQ-Plot")
  Selected_Graphs <- select.list(choices = Graph_Choices, 
                                 multiple = TRUE, 
                                 title = paste("Graphs for:", col_name),
                                 graphics = TRUE)
  
  for (Choice in Selected_Graphs) {
    p <- ggplot(data.frame(x = x), aes(x = x))
    
    if (Choice == "Histogram") {
      print(p + geom_histogram(fill = "steelblue", color = "white") + 
              ggtitle(paste(col_name, "- Histogram")))
      
    } else if (Choice == "Box-Plot") {
      print(ggplot(data.frame(x = x), aes(y = x)) + geom_boxplot(fill = "tomato") + 
              ggtitle(paste(col_name, "- Box-Plot")))
      
    } else if (Choice == "Violin-Plot") {
      print(ggplot(data.frame(x = x), aes(x = "", y = x)) + geom_violin(fill = "gold") + 
              ggtitle(paste(col_name, "- Violin Plot")))
      
    } else if (Choice == "Density-Plot") {
      print(p + geom_density(fill = "lightgreen", alpha = 0.5) + 
              ggtitle(paste(col_name, "- Density Plot")))
      
    } else if (Choice == "QQ-Plot") {
      print(ggplot(data.frame(x = x), aes(sample = x)) + 
              stat_qq() + stat_qq_line() + 
              ggtitle(paste(col_name, "- QQ Plot")))
    }
  }
  
  return(Descriptive_Statistic_Results)
}


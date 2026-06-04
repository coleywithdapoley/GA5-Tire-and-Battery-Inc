//
//  AppFieldLabel.swift
//  GA5 Tire and Battery Inc
//

import SwiftUI

/// Label above custom form fields (Booking form uses native `Form` sections).
struct AppFieldLabel: View {
    let text: String

    var body: some View {
        Text(text)
            .font(.appFieldLabel)
            .foregroundStyle(Color.textSecondary)
            .frame(maxWidth: .infinity, alignment: .leading)
    }
}

#Preview {
    AppFieldLabel(text: "Phone number")
        .padding()
}
